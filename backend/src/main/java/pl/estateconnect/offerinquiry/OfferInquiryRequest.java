
package pl.estateconnect.offerinquiry;

import jakarta.validation.constraints.AssertTrue;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import jakarta.validation.constraints.Pattern;

public record OfferInquiryRequest(

        @NotBlank
        @Size(max = 100)
        String fullName,

        @NotBlank
        @Email
        @Size(max = 254)
        String email,

        @NotBlank
        @Pattern(regexp = "^\\+?[0-9][0-9 ]{7,17}[0-9]$")
        String phone,

        @NotBlank
        String message,

        @AssertTrue
        boolean contactConsent

) {
}
