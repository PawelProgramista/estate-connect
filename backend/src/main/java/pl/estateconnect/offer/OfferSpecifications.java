package pl.estateconnect.offer;

import jakarta.persistence.criteria.Predicate;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.util.StringUtils;

import java.util.ArrayList;
import java.util.List;
import java.util.Locale;

public final class OfferSpecifications {

    private OfferSpecifications() {
    }

    public static Specification<Offer> withFilter(OfferFilterRequest filter) {
        return withFilter(filter, true);
    }

    public static Specification<Offer> withAdminFilter(OfferFilterRequest filter) {
        return withFilter(filter, false);
    }

    private static Specification<Offer> withFilter(OfferFilterRequest filter, boolean activeOnly) {
        return (root, query, cb) -> {
            List<Predicate> predicates = new ArrayList<>();
            if (activeOnly) {
                predicates.add(cb.equal(root.get("status"), OfferStatus.ACTIVE));
            }

            if (filter == null) {
                return cb.and(predicates.toArray(Predicate[]::new));
            }

            if (StringUtils.hasText(filter.city())) {
                predicates.add(cb.equal(
                        cb.lower(root.get("city")),
                        filter.city().trim().toLowerCase(Locale.ROOT)
                ));
            }
            if (StringUtils.hasText(filter.district())) {
                predicates.add(cb.equal(
                        cb.lower(root.get("district")),
                        filter.district().trim().toLowerCase(Locale.ROOT)
                ));
            }
            if (filter.propertyType() != null) {
                predicates.add(cb.equal(root.get("propertyType"), filter.propertyType()));
            }
            if (filter.minPrice() != null) {
                predicates.add(cb.greaterThanOrEqualTo(root.get("price"), filter.minPrice()));
            }
            if (filter.maxPrice() != null) {
                predicates.add(cb.lessThanOrEqualTo(root.get("price"), filter.maxPrice()));
            }
            if (filter.minArea() != null) {
                predicates.add(cb.greaterThanOrEqualTo(root.get("area"), filter.minArea()));
            }
            if (filter.maxArea() != null) {
                predicates.add(cb.lessThanOrEqualTo(root.get("area"), filter.maxArea()));
            }
            if (filter.minNumberOfRooms() != null) {
                predicates.add(cb.greaterThanOrEqualTo(root.get("numberOfRooms"), filter.minNumberOfRooms()));
            }

            return cb.and(predicates.toArray(Predicate[]::new));
        };
    }
}
