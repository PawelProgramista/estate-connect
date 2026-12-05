package pl.estateconnect.propertysubmission;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.PrePersist;
import jakarta.persistence.Table;
import lombok.Builder;
import lombok.Getter;

import java.math.BigDecimal;
import java.time.Instant;

@Entity
@Table(name = "property_submissions")
@Getter
public class PropertySubmission {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 100)
    private String fullName;

    @Column(nullable = false, length = 20)
    private String phone;

    @Column(nullable = false, length = 254)
    private String email;

    @Column(nullable = false, length = 100)
    private String city;

    @Column(nullable = false, length = 200)
    private String propertyAddress;

    @Column(nullable = false, precision = 10, scale = 2)
    private BigDecimal area;

    @Column(nullable = false)
    private Integer numberOfRooms;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private ContactMethod preferredContactMethod;

    @Column(columnDefinition = "TEXT")
    private String message;

    @Column(nullable = false)
    private boolean contactConsent;

    @Column(nullable = false, updatable = false)
    private Instant createdAt;

    protected PropertySubmission() {
    }

    @Builder
    public PropertySubmission(
            String fullName,
            String phone,
            String email,
            String city,
            String propertyAddress,
            BigDecimal area,
            Integer numberOfRooms,
            ContactMethod preferredContactMethod,
            String message,
            boolean contactConsent
    ) {
        this.fullName = fullName;
        this.phone = phone;
        this.email = email;
        this.city = city;
        this.propertyAddress = propertyAddress;
        this.area = area;
        this.numberOfRooms = numberOfRooms;
        this.preferredContactMethod = preferredContactMethod;
        this.message = message;
        this.contactConsent = contactConsent;
    }

    @PrePersist
    void onCreate() {
        this.createdAt = Instant.now();
    }
}
