package pl.estateconnect.offer;

import org.springframework.stereotype.Component;

@Component
public class OfferMapper {

    public OfferDto toDto(Offer offer) {
        return new OfferDto(
                offer.getId(),
                offer.getTitle(),
                offer.getCity(),
                offer.getDistrict(),
                offer.getStreet(),
                offer.getArea(),
                offer.getPrice(),
                offer.getNumberOfRooms(),
                offer.getDescription(),
                offer.getStatus(),
                offer.getCreatedAt(),
                offer.getImageUrl(),
                offer.getPropertyType()
        );
    }
}
