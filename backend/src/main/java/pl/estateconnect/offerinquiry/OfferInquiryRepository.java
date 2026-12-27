
package pl.estateconnect.offerinquiry;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface OfferInquiryRepository extends JpaRepository<OfferInquiry, Long> {
    boolean existsByOfferId(Long offerId);
}
