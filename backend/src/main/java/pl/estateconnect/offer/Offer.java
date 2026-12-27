package pl.estateconnect.offer;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import lombok.Builder;
import lombok.Getter;
import lombok.Setter;

import java.math.BigDecimal;
import java.time.Instant;

@Entity
@Table(name = "offers")
@Getter
public class Offer {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank
    @Column(nullable = false, length = 100)
    @Setter
    private String title;

    @NotBlank
    @Column(nullable = false, length = 100)
    @Setter
    private String city;

    @Column(length = 100)
    @Setter
    private String district;

    @NotBlank
    @Column(nullable = false, length = 100)
    @Setter
    private String street;

    @Column(nullable = false, precision = 10, scale = 2)
    @Setter
    private BigDecimal area;

    @Column(nullable = false, precision = 12, scale = 2)
    @Setter
    private BigDecimal price;

    @Column(nullable = false)
    @Setter
    private Integer numberOfRooms;

    @Column(columnDefinition = "TEXT")
    @Setter
    private String description;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    @Setter
    private OfferStatus status = OfferStatus.ACTIVE;

    @Column(name = "created_at", nullable = false, updatable = false)
    private Instant createdAt;

    @Column()
    @Setter
    private String imageUrl;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    @Setter
    private PropertyType propertyType;

    protected Offer() {
    }

    @Builder
    public Offer(String title, String city, String district, String street, BigDecimal area,
                 BigDecimal price, Integer numberOfRooms, String description, String imageUrl,
                 PropertyType propertyType) {
        this.title = title;
        this.city = city;
        this.district = district;
        this.street = street;
        this.area = area;
        this.price = price;
        this.numberOfRooms = numberOfRooms;
        this.description = description;
        this.imageUrl = imageUrl;
        this.propertyType = propertyType;
    }

    @PrePersist
    void onCreate() {
        this.createdAt = Instant.now();
    }
}
