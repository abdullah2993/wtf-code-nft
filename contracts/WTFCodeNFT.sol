// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

import '@openzeppelin/contracts/token/ERC721/ERC721.sol';
import '@openzeppelin/contracts/access/Ownable.sol';

contract WTFCodeNFT is ERC721, Ownable {
    uint256 public tokenCounter;
    uint256 public VOTE_FEE = 0.02 ether; // Fee required to vote
    uint256 public PRICE_FACTOR = 0.01 ether; // Price increment per vote
    uint256 public ROYALTY_PERCENTAGE = 5; // 5% royalty fee
    uint256 public CREATION_FEE = 5 ether; // Fee required to create an NFT
    address public immutable creator;

    struct OneLiner {
        string code;
        uint256 basePrice;
        uint256 votes;
    }

    mapping(uint256 => OneLiner) public oneLiners;

    event NFTCreated(
        uint256 indexed tokenId,
        address indexed creator,
        string code,
        uint256 basePrice
    );
    event NFTVoted(uint256 indexed tokenId, uint256 newPrice, uint256 voteCount);
    event NFTPurchased(uint256 indexed tokenId, address seller, address buyer, uint256 price);
    event VoteFeeUpdated(uint256 newVoteFee);
    event PriceFactorUpdated(uint256 newPriceFactor);
    event RoyaltyPercentageUpdated(uint256 newRoyaltyPercentage);
    event CreationFeeUpdated(uint256 newCreationFee);

    constructor() ERC721('WTFCodeNFT', 'WTFCODE') Ownable(msg.sender) {
        tokenCounter = 0;
        creator = msg.sender;
    }

    function setVoteFee(uint256 _voteFee) external onlyOwner {
        require(_voteFee > 0, 'Vote fee must be greater than zero');
        VOTE_FEE = _voteFee;
        emit VoteFeeUpdated(_voteFee);
    }

    function setPriceFactor(uint256 _priceFactor) external onlyOwner {
        require(_priceFactor > 0, 'Price factor must be greater than zero');
        PRICE_FACTOR = _priceFactor;
        emit PriceFactorUpdated(_priceFactor);
    }

    function setRoyaltyPercentage(uint256 _royaltyPercentage) external onlyOwner {
        require(_royaltyPercentage <= 100, 'Royalty percentage must be between 0 and 100');
        ROYALTY_PERCENTAGE = _royaltyPercentage;
        emit RoyaltyPercentageUpdated(_royaltyPercentage);
    }

    function setCreationFee(uint256 _creationFee) external onlyOwner {
        require(_creationFee > 0, 'Creation fee must be greater than zero');
        CREATION_FEE = _creationFee;
        emit CreationFeeUpdated(_creationFee);
    }

    function createNFT(string memory _code, uint256 _basePrice) external payable returns (uint256) {
        require(bytes(_code).length > 0, 'Code cannot be empty');
        require(_basePrice > 0, 'Base price must be greater than zero');
        require(msg.sender == owner() || msg.value >= CREATION_FEE, 'Insufficient creation fee');

        uint256 tokenId = tokenCounter;
        oneLiners[tokenId] = OneLiner(_code, _basePrice, 0);
        _safeMint(msg.sender, tokenId);
        tokenCounter++;

        if (msg.sender != owner()) {
            payable(creator).transfer(msg.value); // Send creation fee to the contract owner
        }

        emit NFTCreated(tokenId, msg.sender, _code, _basePrice);
        return tokenId;
    }

    function voteNFT(uint256 tokenId) external payable {
        require(_exists(tokenId), 'NFT does not exist');
        require(msg.value == VOTE_FEE, 'Incorrect vote fee');

        // Increment vote count and adjust price
        oneLiners[tokenId].votes += 1;

        // Send the vote fee to the creator
        payable(creator).transfer(VOTE_FEE);

        emit NFTVoted(tokenId, getCurrentPrice(tokenId), oneLiners[tokenId].votes);
    }

    function getCurrentPrice(uint256 tokenId) public view returns (uint256) {
        require(_exists(tokenId), 'NFT does not exist');
        return oneLiners[tokenId].basePrice + (oneLiners[tokenId].votes * PRICE_FACTOR);
    }

    function purchaseNFT(uint256 tokenId) external payable {
        require(_exists(tokenId), 'NFT does not exist');
        uint256 price = getCurrentPrice(tokenId);
        require(msg.value >= price, 'Insufficient payment');

        address seller = ownerOf(tokenId);
        require(seller != msg.sender, 'Cannot buy your own NFT');

        uint256 royalty = (price * ROYALTY_PERCENTAGE) / 100;
        uint256 sellerAmount = price - royalty;

        payable(creator).transfer(royalty); // Send royalty to the creator
        payable(seller).transfer(sellerAmount); // Send remaining amount to the seller

        if (msg.value > price) {
            payable(msg.sender).transfer(msg.value - price);
        }

        _transfer(seller, msg.sender, tokenId);
        emit NFTPurchased(tokenId, seller, msg.sender, price);
    }

    function _exists(uint256 tokenId) internal view returns (bool) {
        return _ownerOf(tokenId) != address(0);
    }
}
