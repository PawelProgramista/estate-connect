package pl.estateconnect.offer;

import java.math.BigDecimal;
import java.time.Instant;

public record OfferDto(Long id, String name, String city,
                       String district, String street, BigDecimal surface,
                       BigDecimal price, Integer roomsCount, String description,
                       OfferStatus status, Instant createdAt) {}
