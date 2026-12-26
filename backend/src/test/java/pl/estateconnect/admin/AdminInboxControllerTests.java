package pl.estateconnect.admin;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.webmvc.test.autoconfigure.WebMvcTest;
import org.springframework.context.annotation.Import;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;
import pl.estateconnect.error.GlobalExceptionHandler;

import java.math.BigDecimal;
import java.time.Instant;
import java.util.List;

import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.verifyNoInteractions;
import static org.mockito.Mockito.when;
import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.user;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@WebMvcTest(AdminInboxController.class)
@Import({SecurityConfig.class, GlobalExceptionHandler.class})
class AdminInboxControllerTests {

    @Autowired
    private MockMvc mockMvc;

    @MockitoBean
    private AdminInboxService adminInboxService;

    @Test
    void shouldRequireAuthenticationForPropertySubmissions() throws Exception {
        mockMvc.perform(get("/api/admin/property-submissions"))
                .andExpect(status().isUnauthorized());

        verifyNoInteractions(adminInboxService);
    }

    @Test
    void shouldRequireAuthenticationForOfferInquiries() throws Exception {
        mockMvc.perform(get("/api/admin/offer-inquiries"))
                .andExpect(status().isUnauthorized());

        verifyNoInteractions(adminInboxService);
    }

    @Test
    void shouldReturnPropertySubmissionsForAuthenticatedAdmin() throws Exception {
        when(adminInboxService.getPropertySubmissions()).thenReturn(List.of(
                new PropertySubmissionAdminResponse(
                        1L,
                        "Jan Kowalski",
                        "+48 123 456 789",
                        "jan@example.com",
                        "Gdańsk",
                        "ul. Długa 1",
                        new BigDecimal("54.50"),
                        3,
                        pl.estateconnect.propertysubmission.ContactMethod.PHONE,
                        "Proszę o kontakt.",
                        true,
                        Instant.parse("2026-01-01T10:00:00Z")
                )
        ));

        mockMvc.perform(get("/api/admin/property-submissions")
                        .with(user("admin")))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].id").value(1))
                .andExpect(jsonPath("$[0].fullName").value("Jan Kowalski"))
                .andExpect(jsonPath("$[0].email").value("jan@example.com"))
                .andExpect(jsonPath("$[0].propertyAddress").value("ul. Długa 1"))
                .andExpect(jsonPath("$[0].area").value(54.50))
                .andExpect(jsonPath("$[0].contactConsent").value(true));

        verify(adminInboxService).getPropertySubmissions();
    }

    @Test
    void shouldReturnOfferInquiriesForAuthenticatedAdmin() throws Exception {
        when(adminInboxService.getOfferInquiries()).thenReturn(List.of(
                new OfferInquiryAdminResponse(
                        2L,
                        10L,
                        "Mieszkanie w centrum",
                        "Anna Nowak",
                        "anna@example.com",
                        "+48 987 654 321",
                        "Czy oferta jest aktualna?",
                        true,
                        Instant.parse("2026-01-02T10:00:00Z")
                )
        ));

        mockMvc.perform(get("/api/admin/offer-inquiries")
                        .with(user("admin")))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].id").value(2))
                .andExpect(jsonPath("$[0].offerId").value(10))
                .andExpect(jsonPath("$[0].offerTitle").value("Mieszkanie w centrum"))
                .andExpect(jsonPath("$[0].fullName").value("Anna Nowak"))
                .andExpect(jsonPath("$[0].email").value("anna@example.com"));

        verify(adminInboxService).getOfferInquiries();
    }
}