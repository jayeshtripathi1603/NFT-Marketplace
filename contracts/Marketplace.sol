// SPDX-License-Identifier: MIT
pragma solidity ^0.8.17;

import "@openzeppelin/contracts/token/ERC721/IERC721.sol";
import "@openzeppelin/contracts/security/ReentrancyGuard.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract Marketplace is ReentrancyGuard, Ownable {
    struct Listing {
        address nftContract;
        uint256 tokenId;
        address seller;
        uint256 price;
        bool active;
    }

    uint256 public listingCount;
    mapping(uint256 => Listing) public listings;
    uint256 public marketplaceFeeBps = 250; // 2.5% fee

    event Listed(uint256 listingId, address seller, address nft, uint256 tokenId, uint256 price);
    event Cancelled(uint256 listingId);
    event Bought(uint256 listingId, address buyer, uint256 price);

    function listItem(address nftContract, uint256 tokenId, uint256 price) external nonReentrant returns (uint256) {
        require(price > 0, "Price > 0");
        IERC721 nft = IERC721(nftContract);
        require(nft.ownerOf(tokenId) == msg.sender, "Not owner");

        listingCount += 1;
        listings[listingCount] = Listing({
            nftContract: nftContract,
            tokenId: tokenId,
            seller: msg.sender,
            price: price,
            active: true
        });

        nft.transferFrom(msg.sender, address(this), tokenId);
        emit Listed(listingCount, msg.sender, nftContract, tokenId, price);
        return listingCount;
    }

    function cancelListing(uint256 listingId) external nonReentrant {
        Listing storage l = listings[listingId];
        require(l.active, "inactive");
        require(l.seller == msg.sender, "not seller");
        l.active = false;
        IERC721(l.nftContract).transferFrom(address(this), msg.sender, l.tokenId);
        emit Cancelled(listingId);
    }

    function buy(uint256 listingId) external payable nonReentrant {
        Listing storage l = listings[listingId];
        require(l.active, "inactive");
        require(msg.value == l.price, "pay exact price");

        l.active = false;
        uint256 fee = (msg.value * marketplaceFeeBps) / 10000;
        uint256 sellerAmount = msg.value - fee;
        (bool sentSeller,) = payable(l.seller).call{value: sellerAmount}("");
        require(sentSeller, "seller payment failed");

        IERC721(l.nftContract).transferFrom(address(this), msg.sender, l.tokenId);
        emit Bought(listingId, msg.sender, msg.value);
    }

    function withdrawFees(address payable to) external onlyOwner {
        uint256 bal = address(this).balance;
        require(bal > 0, "no balance");
        (bool s,) = to.call{value: bal}("");
        require(s, "withdraw fail");
    }
}
