
package pl.estateconnect.offerinquiry;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.web.server.ResponseStatusException;
import pl.estateconnect.offer.Offer;
import pl.estateconnect.offer.OfferRepository;
import pl.estateconnect.offer.OfferStatus;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class OfferInquiryServiceTests {

    @Mock
    private OfferInquiryRepository offerInquiryRepository;

    @Mock
    private OfferRepository offerRepository;

    @InjectMocks
    private OfferInquiryService offerInquiryService;

    private OfferInquiryRequest request;

    @BeforeEach
    void setUp() {
        request = new OfferInquiryRequest(
                "Jan Kowalski",
                "jan.kowalski@example.com",
                "+48 123 456 789",
                "Czy oferta jest nadal aktualna?",
                true
        );
    }

    @Test
    void shouldReturnNotFoundWhenOfferDoesNotExist() {
        when(offerRepository.findById(1L)).thenReturn(Optional.empty());

        ResponseStatusException exception = assertThrows(
                ResponseStatusException.class,
                () -> offerInquiryService.create(1L, request)
        );

        assertEquals(404, exception.getStatusCode().value());
        verify(offerInquiryRepository, never()).save(any(OfferInquiry.class));
    }

    @Test
    void shouldReturnConflictWhenOfferIsSold() {
        Offer soldOffer = Offer.builder()
                .title("Mieszkanie")
                .city("Gdańsk")
                .street("Długa")
                .build();

        soldOffer.setStatus(OfferStatus.SOLD);

        when(offerRepository.findById(1L)).thenReturn(Optional.of(soldOffer));

        ResponseStatusException exception = assertThrows(
                ResponseStatusException.class,
                () -> offerInquiryService.create(1L, request)
        );

        assertEquals(409, exception.getStatusCode().value());
        verify(offerInquiryRepository, never()).save(any(OfferInquiry.class));
    }
}
