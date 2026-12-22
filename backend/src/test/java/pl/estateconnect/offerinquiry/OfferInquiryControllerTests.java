
package pl.estateconnect.offerinquiry;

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

@WebMvcTest(OfferInquiryController.class)
@Import({SecurityConfig.class, GlobalExceptionHandler.class})
class OfferInquiryControllerTests {

    @Autowired
    private MockMvc mockMvc;

    @MockitoBean
    private OfferInquiryService offerInquiryService;

    @Test
    void shouldCreateOfferInquiryWithoutCsrfToken() throws Exception {
        String validRequestBody = """
                {
                  "fullName": "Jan Kowalski",
                  "email": "jan.kowalski@example.com",
                  "phone": "+48 123 456 789",
                  "message": "Czy oferta jest nadal aktualna?",
                  "contactConsent": true
                }
                """;

        when(offerInquiryService.create(
                any(Long.class),
                any(OfferInquiryRequest.class)
        )).thenReturn(new OfferInquiryResponse(1L));

        mockMvc.perform(post("/api/offers/1/inquiries")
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
                  "email": "not-an-email",
                  "phone": "abc",
                  "message": "",
                  "contactConsent": false
                }
                """;

        mockMvc.perform(post("/api/offers/1/inquiries")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(invalidRequestBody))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.errors[*].field",
                        containsInAnyOrder(
                                "fullName",
                                "email",
                                "phone",
                                "message",
                                "contactConsent"
                        )));

        verifyNoInteractions(offerInquiryService);
    }
}
