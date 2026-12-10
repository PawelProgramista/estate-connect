package pl.estateconnect.offer;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.ArgumentCaptor;
import org.mockito.Captor;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.ArgumentMatchers.anyList;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class SampleOfferLoaderTests {

    @Mock
    private OfferRepository offerRepository;

    @InjectMocks
    private SampleOfferLoader sampleOfferLoader;

    @Captor
    private ArgumentCaptor<List<Offer>> savedOffersCaptor;

    @Test
    void shouldInsertSampleOffersWhenThereAreNoOffers() {
        when(offerRepository.count()).thenReturn(0L);

        sampleOfferLoader.run();

        verify(offerRepository).saveAll(savedOffersCaptor.capture());
        List<Offer> savedOffers = savedOffersCaptor.getValue();
        assertThat(savedOffers).hasSize(12);
        assertThat(savedOffers).extracting(Offer::getCity).contains("Gdańsk", "Gdynia", "Sopot");
        assertThat(savedOffers).filteredOn(offer -> offer.getStatus() == OfferStatus.ACTIVE).hasSize(9);
        assertThat(savedOffers).filteredOn(offer -> offer.getStatus() == OfferStatus.SOLD).hasSize(3);
    }

    @Test
    void shouldNotInsertSampleOffersWhenOffersAlreadyExist() {
        when(offerRepository.count()).thenReturn(5L);

        sampleOfferLoader.run();

        verify(offerRepository, never()).saveAll(anyList());
    }
}
