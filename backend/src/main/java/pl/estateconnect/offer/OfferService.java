package pl.estateconnect.offer;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class OfferService {
    private final OfferRepository offerRepository;
    private final OfferMapper offerMapper;

    public List<OfferDto> findActiveOffers(OfferFilterRequest filter) {
        return offerRepository.findAll(OfferSpecifications.withFilter(filter)).stream()
                .map(offerMapper::toDto)
                .toList();
    }

    public Optional<OfferDto> findById(Long id) {
        return offerRepository.findById(id).map(offerMapper::toDto);
    }
}
