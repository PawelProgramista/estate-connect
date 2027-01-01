
package pl.estateconnect.offerinquiry;

import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/admin/offer-inquiries")
@RequiredArgsConstructor
public class AdminOfferInquiryController {

    private final OfferInquiryService offerInquiryService;

    @GetMapping
    public List<OfferInquiryAdminResponse> getOfferInquiries() {
        return offerInquiryService.getAllForAdmin();
    }
}
