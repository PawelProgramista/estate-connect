package pl.estateconnect.offer;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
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
    @NotNull
    @Column(nullable = false, length = 100)
    @Setter
    private String name;

    @NotBlank
    @NotNull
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
    private BigDecimal surface;

    @Column(nullable = false, precision = 12, scale = 2)
    @Setter
    private BigDecimal price;

    @Column(nullable = false)
    @Setter
    private Integer roomsCount;

    @Column
    @Setter
    private String description;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    @Setter
    private OfferStatus status = OfferStatus.ACTIVE;

    @Column(name = "created_at", nullable = false, updatable = false)
    private Instant createdAt;

    protected Offer() {}

    @Builder
    public Offer(String name, String city, String district, String street, BigDecimal surface, BigDecimal price, Integer roomsCount, String description) {
        this.name = name;
        this.city = city;
        this.district = district;
        this.street = street;
        this.surface = surface;
        this.price = price;
        this.roomsCount = roomsCount;
        this.description = description;
    }

    @PrePersist
    void onCreate() {
        this.createdAt = Instant.now();
    }
}
