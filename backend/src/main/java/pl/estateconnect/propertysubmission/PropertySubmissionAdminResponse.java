package pl.estateconnect.propertysubmission;

import java.math.BigDecimal;
import java.time.Instant;

public record PropertySubmissionAdminResponse(
        Long id,
        String fullName,
        String phone,
        String email,
        String city,
        String propertyAddress,
        BigDecimal area,
        Integer numberOfRooms,
        ContactMethod preferredContactMethod,
        String message,
        boolean contactConsent,
        Instant createdAt
) {
}