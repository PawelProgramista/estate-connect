
package pl.estateconnect.offer;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.webmvc.test.autoconfigure.WebMvcTest;
import org.springframework.context.annotation.Import;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;
import pl.estateconnect.admin.SecurityConfig;
import pl.estateconnect.error.GlobalExceptionHandler;

import java.math.BigDecimal;
import java.time.Instant;
import java.util.List;
import java.util.Optional;

import static org.hamcrest.Matchers.containsInAnyOrder;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.verifyNoInteractions;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.cookie;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@WebMvcTest(OfferController.class)
@Import({SecurityConfig.class, GlobalExceptionHandler.class})
class OfferControllerTests {

    @Autowired
    private MockMvc mockMvc;

    @MockitoBean
    private OfferService offerService;

    @Test
    void shouldReturnActiveOffersWithoutFilterParameters() throws Exception {
        OfferFilterRequest expectedFilter = new OfferFilterRequest(null, null, null, null, null, null, null, null);
        OfferDto offer = sampleOfferDto();
        when(offerService.findActiveOffers(expectedFilter)).thenReturn(List.of(offer));

        mockMvc.perform(get("/api/offers"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].id").value(1))
                .andExpect(jsonPath("$[0].city").value("Gdańsk"));

        verify(offerService).findActiveOffers(expectedFilter);
    }

    @Test
    void shouldSetXsrfTokenCookieWhenGettingOffers() throws Exception {
        OfferFilterRequest expectedFilter = new OfferFilterRequest(null, null, null, null, null, null, null, null);
        when(offerService.findActiveOffers(expectedFilter)).thenReturn(List.of());

        mockMvc.perform(get("/api/offers"))
                .andExpect(status().isOk())
                .andExpect(cookie().exists("XSRF-TOKEN"))
                .andExpect(cookie().httpOnly("XSRF-TOKEN", false));

        verify(offerService).findActiveOffers(expectedFilter);
    }

    @Test
    void shouldBindFilterParametersAndReturnMatchingOffers() throws Exception {
        OfferFilterRequest expectedFilter = new OfferFilterRequest(
                "Gdańsk",
                "Śródmieście",
                PropertyType.APARTMENT,
                new BigDecimal("300000"),
                new BigDecimal("700000"),
                new BigDecimal("40.5"),
                new BigDecimal("90"),
                2
        );
        when(offerService.findActiveOffers(expectedFilter)).thenReturn(List.of(sampleOfferDto()));

        mockMvc.perform(get("/api/offers")
                        .param("city", "Gdańsk")
                        .param("district", "Śródmieście")
                        .param("propertyType", "APARTMENT")
                        .param("minPrice", "300000")
                        .param("maxPrice", "700000")
                        .param("minArea", "40.5")
                        .param("maxArea", "90")
                        .param("minNumberOfRooms", "2"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].id").value(1));

        verify(offerService).findActiveOffers(expectedFilter);
    }

    @Test
    void shouldAcceptZeroValuesForFilterParameters() throws Exception {
        OfferFilterRequest expectedFilter = new OfferFilterRequest(
                null,
                null,
                null,
                BigDecimal.ZERO,
                BigDecimal.ZERO,
                BigDecimal.ZERO,
                BigDecimal.ZERO,
                0
        );
        when(offerService.findActiveOffers(expectedFilter)).thenReturn(List.of());

        mockMvc.perform(get("/api/offers")
                        .param("minPrice", "0")
                        .param("maxPrice", "0")
                        .param("minArea", "0")
                        .param("maxArea", "0")
                        .param("minNumberOfRooms", "0"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$").isEmpty());

        verify(offerService).findActiveOffers(expectedFilter);
    }

    @Test
    void shouldReturnFieldErrorsForNegativeFilterParameters() throws Exception {
        mockMvc.perform(get("/api/offers")
                        .param("minPrice", "-1")
                        .param("maxPrice", "-10")
                        .param("minArea", "-0.5")
                        .param("maxArea", "-1")
                        .param("minNumberOfRooms", "-2"))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.errors[*].field",
                        containsInAnyOrder("minPrice", "maxPrice", "minArea", "maxArea", "minNumberOfRooms")));

        verifyNoInteractions(offerService);
    }

    @Test
    void shouldReturnOfferByIdWithoutAuthentication() throws Exception {
        OfferDto offer = sampleOfferDto();
        when(offerService.findById(1L)).thenReturn(Optional.of(offer));

        mockMvc.perform(get("/api/offers/1"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value(1))
                .andExpect(jsonPath("$.city").value("Gdańsk"));

        verify(offerService).findById(1L);
    }

    @Test
    void shouldReturnNotFoundWhenOfferDoesNotExist() throws Exception {
        when(offerService.findById(999L)).thenReturn(Optional.empty());

        mockMvc.perform(get("/api/offers/999"))
                .andExpect(status().isNotFound());

        verify(offerService).findById(999L);
    }

    private OfferDto sampleOfferDto() {
        return new OfferDto(
                1L,
                "Mieszkanie w centrum",
                "Gdańsk",
                "Śródmieście",
                "ul. Długa 10",
                new BigDecimal("54.50"),
                new BigDecimal("550000.00"),
                3,
                "Opis oferty",
                OfferStatus.ACTIVE,
                Instant.parse("2026-01-01T10:00:00Z"),
                "/images/offers/1.jpg",
                PropertyType.APARTMENT
        );
    }
}
