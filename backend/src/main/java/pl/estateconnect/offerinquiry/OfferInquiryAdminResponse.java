package pl.estateconnect.offerinquiry;

import java.time.Instant;

public record OfferInquiryAdminResponse(
        Long id,
        Long offerId,
        String offerTitle,
        String fullName,
        String email,
        String phone,
        String message,
        boolean contactConsent,
        Instant createdAt
) {
}