
package pl.estateconnect.offerinquiry;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/offers/{offerId}/inquiries")
@RequiredArgsConstructor
public class OfferInquiryController {

    private final OfferInquiryService offerInquiryService;

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public OfferInquiryResponse create(
            @PathVariable Long offerId,
            @Valid @RequestBody OfferInquiryRequest request
    ) {
        return offerInquiryService.create(offerId, request);
    }
}
