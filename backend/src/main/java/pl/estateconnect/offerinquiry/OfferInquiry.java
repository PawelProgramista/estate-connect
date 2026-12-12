
package pl.estateconnect.offerinquiry;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.PrePersist;
import jakarta.persistence.Table;
import lombok.Builder;
import lombok.Getter;
import pl.estateconnect.offer.Offer;

import java.time.Instant;

@Entity
@Table(name = "offer_inquiries")
@Getter
public class OfferInquiry {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "offer_id", nullable = false)
    private Offer offer;

    @Column(nullable = false, length = 100)
    private String fullName;

    @Column(nullable = false, length = 254)
    private String email;

    @Column(nullable = false, length = 20)
    private String phone;

    @Column(nullable = false, columnDefinition = "TEXT")
    private String message;

    @Column(nullable = false)
    private boolean contactConsent;

    @Column(nullable = false, updatable = false)
    private Instant createdAt;

    protected OfferInquiry() {
    }

    @Builder
    public OfferInquiry(
            Offer offer,
            String fullName,
            String email,
            String phone,
            String message,
            boolean contactConsent
    ) {
        this.offer = offer;
        this.fullName = fullName;
        this.email = email;
        this.phone = phone;
        this.message = message;
        this.contactConsent = contactConsent;
    }

    @PrePersist
    void onCreate() {
        this.createdAt = Instant.now();
    }
}
