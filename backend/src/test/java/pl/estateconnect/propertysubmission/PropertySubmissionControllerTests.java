
package pl.estateconnect.propertysubmission;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.webmvc.test.autoconfigure.WebMvcTest;
import org.springframework.context.annotation.Import;
import org.springframework.http.MediaType;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;
import pl.estateconnect.admin.SecurityConfig;
import pl.estateconnect.error.GlobalExceptionHandler;

import static org.hamcrest.Matchers.containsInAnyOrder;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.verifyNoInteractions;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@WebMvcTest(PropertySubmissionController.class)
@Import({SecurityConfig.class, GlobalExceptionHandler.class})
class PropertySubmissionControllerTests {

    @Autowired
    private MockMvc mockMvc;

    @MockitoBean
    private PropertySubmissionService propertySubmissionService;

    @Test
    void shouldCreatePropertySubmissionWithoutCsrfToken() throws Exception {
        String validRequestBody = """
                {
                  "fullName": "Jan Kowalski",
                  "phone": "+48 123 456 789",
                  "email": "jan.kowalski@example.com",
                  "city": "Gdańsk",
                  "propertyAddress": "ul. Długa 1/2",
                  "area": 54.5,
                  "numberOfRooms": 3,
                  "preferredContactMethod": "PHONE",
                  "message": "Proszę o kontakt po 16.",
                  "contactConsent": true
                }
                """;

        when(propertySubmissionService.create(any(PropertySubmissionRequest.class)))
                .thenReturn(new PropertySubmissionResponse(1L));

        mockMvc.perform(post("/api/property-submissions")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(validRequestBody))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.id").value(1));
    }

    @Test
    void shouldReturnFieldErrorsForInvalidRequestWithoutCsrfToken() throws Exception {
        String invalidRequestBody = """
                {
                  "fullName": "",
                  "phone": "abc",
                  "email": "not-an-email",
                  "city": "Gdańsk",
                  "propertyAddress": "ul. Długa 1/2",
                  "area": 0,
                  "numberOfRooms": 3,
                  "preferredContactMethod": "EMAIL",
                  "contactConsent": false
                }
                """;

        mockMvc.perform(post("/api/property-submissions")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(invalidRequestBody))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.errors[*].field",
                        containsInAnyOrder("fullName", "phone", "email", "area", "contactConsent")));

        verifyNoInteractions(propertySubmissionService);
    }
}
