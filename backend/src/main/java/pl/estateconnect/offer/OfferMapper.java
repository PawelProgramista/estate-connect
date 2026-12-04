package pl.estateconnect.offer;

import org.springframework.stereotype.Component;

@Component
public class OfferMapper {

    public OfferDto toDto(Offer offer) {
        return new OfferDto(
                offer.getId(),
                offer.getName(),
                offer.getCity(),
                offer.getDistrict(),
                offer.getStreet(),
                offer.getSurface(),
                offer.getPrice(),
                offer.getRoomsCount(),
                offer.getDescription(),
                offer.getStatus(),
                offer.getCreatedAt()
        );
    }
}
