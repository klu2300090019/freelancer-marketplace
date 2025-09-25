package com.klu.service;

import org.springframework.stereotype.Service;
import com.klu.model.Bid;
import com.klu.repository.BidRepository;
import java.util.List;

@Service
public class BidService {

    private final BidRepository bidRepository;

    public BidService(BidRepository bidRepository) {
        this.bidRepository = bidRepository;
    }

    public List<Bid> getAllBids() {
        return bidRepository.findAll();
    }

    public Bid saveBid(Bid bid) {
        return bidRepository.save(bid);
    }
}
