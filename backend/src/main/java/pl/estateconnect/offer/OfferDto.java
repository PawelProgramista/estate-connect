package pl.estateconnect.offer;

import java.math.BigDecimal;
import java.time.Instant;

public record OfferDto(Long id, String title, String city,
                       String district, String street, BigDecimal area,
                       BigDecimal price, Integer numberOfRooms, String description,
                       OfferStatus status, Instant createdAt, String imageUrl, PropertyType propertyType) {
}
