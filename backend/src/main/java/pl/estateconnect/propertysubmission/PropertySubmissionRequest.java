package pl.estateconnect.propertysubmission;

import jakarta.validation.constraints.AssertTrue;
import jakarta.validation.constraints.Digits;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.Size;

import java.math.BigDecimal;

public record PropertySubmissionRequest(
        @NotBlank @Size(max = 100) String fullName,
        @NotBlank @Pattern(regexp = "^\\+?[0-9][0-9 ]{7,17}[0-9]$") String phone,
        @NotBlank @Email @Size(max = 254) String email,
        @NotBlank @Size(max = 100) String city,
        @NotBlank @Size(max = 200) String propertyAddress,
        @NotNull @Positive @Digits(integer = 8, fraction = 2) BigDecimal area,
        @NotNull @Positive Integer numberOfRooms,
        @NotNull ContactMethod preferredContactMethod,
        @Size(max = 2000) String message,
        @AssertTrue boolean contactConsent
) {
}
