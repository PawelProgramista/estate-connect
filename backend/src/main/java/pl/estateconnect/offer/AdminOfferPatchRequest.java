package pl.estateconnect.offer;

import jakarta.validation.constraints.NotNull;

public record AdminOfferPatchRequest(
        @NotNull OfferStatus status
) { }
