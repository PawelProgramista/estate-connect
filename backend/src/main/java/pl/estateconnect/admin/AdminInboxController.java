package pl.estateconnect.admin;

import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/admin")
@RequiredArgsConstructor
public class AdminInboxController {

    private final AdminInboxService adminInboxService;

    @GetMapping("/property-submissions")
    public List<PropertySubmissionAdminResponse> getPropertySubmissions() {
        return adminInboxService.getPropertySubmissions();
    }

    @GetMapping("/offer-inquiries")
    public List<OfferInquiryAdminResponse> getOfferInquiries() {
        return adminInboxService.getOfferInquiries();
    }
}