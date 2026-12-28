
package pl.estateconnect.propertysubmission;

import lombok.RequiredArgsConstructor;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/admin/property-submissions")
@RequiredArgsConstructor
public class AdminPropertySubmissionController {

    private final PropertySubmissionService propertySubmissionService;

    @GetMapping
    public List<PropertySubmissionAdminResponse> getPropertySubmissions() {
        return propertySubmissionService.getAllForAdmin();
    }
}
