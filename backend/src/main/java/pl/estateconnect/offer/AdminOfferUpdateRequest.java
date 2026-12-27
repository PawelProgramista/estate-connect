package pl.estateconnect.offer;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;

import java.math.BigDecimal;

public record AdminOfferUpdateRequest(
        @NotBlank String title,
        @NotBlank String city,
        String district,
        @NotBlank String street,
        @NotNull @Positive BigDecimal area,
        @NotNull @Positive BigDecimal price,
        @NotNull @Positive Integer numberOfRooms,
        String description,
        String imageUrl,
        @NotNull PropertyType propertyType,
        @NotNull OfferStatus status
) {
}
