package com.klu.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.klu.model.Bid;

public interface BidRepository extends JpaRepository<Bid, Long> {
}
