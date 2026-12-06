package pl.estateconnect.propertysubmission;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/property-submissions")
@RequiredArgsConstructor
public class PropertySubmissionController {

    private final PropertySubmissionService propertySubmissionService;

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public PropertySubmissionResponse create(@Valid @RequestBody PropertySubmissionRequest propertySubmissionRequest) {
        return propertySubmissionService.create(propertySubmissionRequest);
    }
}
