package pl.estateconnect.offer;

import jakarta.validation.constraints.PositiveOrZero;

import java.math.BigDecimal;

public record OfferFilterRequest(
        String city,
        PropertyType propertyType,
        @PositiveOrZero BigDecimal minPrice,
        @PositiveOrZero BigDecimal maxPrice,
        @PositiveOrZero BigDecimal minArea,
        @PositiveOrZero BigDecimal maxArea,
        @PositiveOrZero Integer minNumberOfRooms
) {
}
