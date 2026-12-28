package pl.estateconnect.offer;

import jakarta.persistence.criteria.CriteriaBuilder;
import jakarta.persistence.criteria.CriteriaQuery;
import jakarta.persistence.criteria.Expression;
import jakarta.persistence.criteria.Path;
import jakarta.persistence.criteria.Predicate;
import jakarta.persistence.criteria.Root;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.math.BigDecimal;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class OfferSpecificationsTest {

    @Mock
    private Root<Offer> root;

    @Mock
    private CriteriaQuery<?> query;

    @Mock
    private CriteriaBuilder cb;

    @Test
    void shouldFilterOnlyByActiveStatusWhenFilterIsNull() {
        Path<OfferStatus> statusPath = mock();
        Predicate statusPredicate = mock();
        Predicate combinedPredicate = mock();

        when(root.<OfferStatus>get("status")).thenReturn(statusPath);
        when(cb.equal(statusPath, OfferStatus.ACTIVE)).thenReturn(statusPredicate);
        when(cb.and(statusPredicate)).thenReturn(combinedPredicate);

        Predicate result = OfferSpecifications.withFilter(null).toPredicate(root, query, cb);

        assertThat(result).isSameAs(combinedPredicate);
        verify(cb).equal(statusPath, OfferStatus.ACTIVE);
        verify(cb, never()).lower(any());
    }

    @Test
    void shouldIgnoreBlankCityAndFilterByActiveStatus() {
        Path<OfferStatus> statusPath = mock();
        Predicate statusPredicate = mock();
        Predicate combinedPredicate = mock();

        when(root.<OfferStatus>get("status")).thenReturn(statusPath);
        when(cb.equal(statusPath, OfferStatus.ACTIVE)).thenReturn(statusPredicate);
        when(cb.and(statusPredicate)).thenReturn(combinedPredicate);

        OfferFilterRequest filter = new OfferFilterRequest("   ", "  ", null, null, null, null, null, null);
        Predicate result = OfferSpecifications.withFilter(filter).toPredicate(root, query, cb);

        assertThat(result).isSameAs(combinedPredicate);
        verify(cb, never()).lower(any());
    }

    @Test
    void shouldFilterByPropertyTypeWhenProvided() {
        Path<OfferStatus> statusPath = mock();
        Path<PropertyType> propertyTypePath = mock();
        Predicate statusPredicate = mock();
        Predicate propertyTypePredicate = mock();
        Predicate combinedPredicate = mock();

        when(root.<OfferStatus>get("status")).thenReturn(statusPath);
        when(root.<PropertyType>get("propertyType")).thenReturn(propertyTypePath);
        when(cb.equal(statusPath, OfferStatus.ACTIVE)).thenReturn(statusPredicate);
        when(cb.equal(propertyTypePath, PropertyType.HOUSE)).thenReturn(propertyTypePredicate);
        when(cb.and(new Predicate[]{statusPredicate, propertyTypePredicate})).thenReturn(combinedPredicate);

        OfferFilterRequest filter = new OfferFilterRequest(null, null, PropertyType.HOUSE, null, null, null, null, null);
        Predicate result = OfferSpecifications.withFilter(filter).toPredicate(root, query, cb);

        assertThat(result).isSameAs(combinedPredicate);
        verify(cb).equal(propertyTypePath, PropertyType.HOUSE);
    }

    @Test
    void shouldBuildCaseInsensitiveCityAndRangePredicates() {
        Path<OfferStatus> statusPath = mock();
        Path<String> cityPath = mock();
        Path<BigDecimal> pricePath = mock();
        Path<BigDecimal> areaPath = mock();
        Path<Integer> roomsPath = mock();

        Expression<String> lowerCityExpr = mock();
        Predicate statusPredicate = mock();
        Predicate cityPredicate = mock();
        Predicate minPricePredicate = mock();
        Predicate maxPricePredicate = mock();
        Predicate minAreaPredicate = mock();
        Predicate maxAreaPredicate = mock();
        Predicate roomsPredicate = mock();
        Predicate combinedPredicate = mock();

        when(root.<OfferStatus>get("status")).thenReturn(statusPath);
        when(root.<String>get("city")).thenReturn(cityPath);
        when(root.<BigDecimal>get("price")).thenReturn(pricePath);
        when(root.<BigDecimal>get("area")).thenReturn(areaPath);
        when(root.<Integer>get("numberOfRooms")).thenReturn(roomsPath);

        when(cb.equal(statusPath, OfferStatus.ACTIVE)).thenReturn(statusPredicate);
        when(cb.lower(cityPath)).thenReturn(lowerCityExpr);
        when(cb.equal(lowerCityExpr, "gdańsk")).thenReturn(cityPredicate);

        BigDecimal minPrice = new BigDecimal("300000");
        BigDecimal maxPrice = new BigDecimal("700000");
        BigDecimal minArea = new BigDecimal("40");
        BigDecimal maxArea = new BigDecimal("80");

        when(cb.greaterThanOrEqualTo(pricePath, minPrice)).thenReturn(minPricePredicate);
        when(cb.lessThanOrEqualTo(pricePath, maxPrice)).thenReturn(maxPricePredicate);
        when(cb.greaterThanOrEqualTo(areaPath, minArea)).thenReturn(minAreaPredicate);
        when(cb.lessThanOrEqualTo(areaPath, maxArea)).thenReturn(maxAreaPredicate);
        when(cb.greaterThanOrEqualTo(roomsPath, 2)).thenReturn(roomsPredicate);

        when(cb.and(
                statusPredicate,
                cityPredicate,
                minPricePredicate,
                maxPricePredicate,
                minAreaPredicate,
                maxAreaPredicate,
                roomsPredicate
        )).thenReturn(combinedPredicate);

        OfferFilterRequest filter = new OfferFilterRequest(
                "  GdaŃSK  ",
                null,
                null,
                minPrice,
                maxPrice,
                minArea,
                maxArea,
                2
        );

        Predicate result = OfferSpecifications.withFilter(filter).toPredicate(root, query, cb);

        assertThat(result).isSameAs(combinedPredicate);
        verify(cb).equal(lowerCityExpr, "gdańsk");
    }

    @Test
    void shouldFilterByDistrictCaseInsensitivelyWhenProvided() {
        Path<OfferStatus> statusPath = mock();
        Path<String> districtPath = mock();
        Expression<String> lowerDistrictExpr = mock();
        Predicate statusPredicate = mock();
        Predicate districtPredicate = mock();
        Predicate combinedPredicate = mock();

        when(root.<OfferStatus>get("status")).thenReturn(statusPath);
        when(root.<String>get("district")).thenReturn(districtPath);
        when(cb.equal(statusPath, OfferStatus.ACTIVE)).thenReturn(statusPredicate);
        when(cb.lower(districtPath)).thenReturn(lowerDistrictExpr);
        when(cb.equal(lowerDistrictExpr, "wrzeszcz")).thenReturn(districtPredicate);
        when(cb.and(new Predicate[]{statusPredicate, districtPredicate})).thenReturn(combinedPredicate);

        OfferFilterRequest filter = new OfferFilterRequest(
                null,
                "  Wrzeszcz  ",
                null,
                null,
                null,
                null,
                null,
                null
        );

        Predicate result = OfferSpecifications.withFilter(filter).toPredicate(root, query, cb);

        assertThat(result).isSameAs(combinedPredicate);
        verify(cb).equal(lowerDistrictExpr, "wrzeszcz");
    }
}
