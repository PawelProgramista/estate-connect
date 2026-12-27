package pl.estateconnect.offer;

import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;
import pl.estateconnect.offerinquiry.OfferInquiryRepository;

import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class AdminOfferService {
    private final OfferRepository offerRepository;
    private final OfferMapper offerMapper;
    private final OfferInquiryRepository offerInquiryRepository;

    public List<OfferDto> adminFindOffers(OfferFilterRequest filter) {
        Sort newestFirst = Sort.by(Sort.Direction.DESC, "createdAt");
        return offerRepository.findAll(OfferSpecifications.withAdminFilter(filter), newestFirst).stream()
            .map(offerMapper::toDto)
            .toList();
    }

    public Optional<OfferDto> adminFindById(Long id){ return offerRepository.findById(id).map(offerMapper::toDto); }

    @Transactional
    public OfferDto adminCreateOffer(AdminOfferCreateRequest request) {
        Offer offer = Offer.builder()
            .title(request.title())
            .city(request.city())
            .district(request.district())
            .street(request.street())
            .area(request.area())
            .price(request.price())
            .numberOfRooms(request.numberOfRooms())
            .description(request.description())
            .imageUrl(request.imageUrl())
            .propertyType(request.propertyType())
            .build();
        return offerMapper.toDto(offerRepository.save(offer));
    }

    @Transactional
    public Optional<OfferDto> adminUpdateOffer(Long id, AdminOfferUpdateRequest request) {
        return offerRepository.findById(id)
            .map(offer -> {
                offer.setTitle(request.title());
                offer.setCity(request.city());
                offer.setDistrict(request.district());
                offer.setStreet(request.street());
                offer.setArea(request.area());
                offer.setPrice(request.price());
                offer.setNumberOfRooms(request.numberOfRooms());
                offer.setDescription(request.description());
                offer.setImageUrl(request.imageUrl());
                offer.setPropertyType(request.propertyType());
                offer.setStatus(request.status());
                return offerMapper.toDto(offer);
            });
    }

    @Transactional
    public Optional<OfferDto> adminUpdateOfferStatus(Long id, AdminOfferPatchRequest request) {
        return offerRepository.findById(id)
            .map( offer -> {
                offer.setStatus(request.status());
                return offerMapper.toDto(offer);
            });
    }

    @Transactional
    public void adminDeleteOffer(Long id) {
        Offer offer = offerRepository.findById(id)
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Offer not found"));

        if (offerInquiryRepository.existsByOfferId(id)) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Offer has buyer inquiries and cannot be deleted");
        }

        offerRepository.delete(offer);
    }
}
