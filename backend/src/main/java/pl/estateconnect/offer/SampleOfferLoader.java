package pl.estateconnect.offer;

import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Profile;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.util.List;

@Component
@Profile("dev")
@RequiredArgsConstructor
public class SampleOfferLoader implements CommandLineRunner {

    private final OfferRepository offerRepository;

    @Override
    public void run(String... arguments) {
        if (offerRepository.count() > 0) {
            return;
        }
        offerRepository.saveAll(createSampleOffers());
    }

    private List<Offer> createSampleOffers() {
        return List.of(
                activeOffer(
                        "Przestronne mieszkanie z balkonem we Wrzeszczu",
                        "Gdańsk", "Wrzeszcz", "ul. Grunwaldzka 120",
                        "64.50", "789000.00", 3,
                        "Jasne mieszkanie na trzecim piętrze, blisko SKM i Galerii Bałtyckiej. Balkon od strony podwórza.",
                        PropertyType.APARTMENT, "/images/offers/1.jpg"
                ),
                activeOffer(
                        "Kawalerka przy Długim Targu",
                        "Gdańsk", "Śródmieście", "ul. Ogarna 45",
                        "28.00", "529000.00", 1,
                        "Odnowiona kawalerka w kamienicy na Starym Mieście. Dobra pod wynajem krótkoterminowy.",
                        PropertyType.STUDIO, "/images/offers/2.jpg"
                ),
                activeOffer(
                        "Dom z ogrodem w Oliwie",
                        "Gdańsk", "Oliwa", "ul. Polanki 18",
                        "148.00", "1890000.00", 5,
                        "Dom wolnostojący z ogrodem i garażem, kilka minut spacerem od parku Oliwskiego.",
                        PropertyType.HOUSE, "/images/offers/3.jpg"
                ),
                activeOffer(
                        "Mieszkanie z widokiem na morze na Przymorzu",
                        "Gdańsk", "Przymorze", "ul. Obrońców Wybrzeża 7",
                        "47.20", "615000.00", 2,
                        "Mieszkanie na dziewiątym piętrze z widokiem na zatokę. Do plaży 10 minut pieszo.",
                        PropertyType.APARTMENT, "/images/offers/4.jpg"
                ),
                activeOffer(
                        "Nowe mieszkanie na Jasieniu",
                        "Gdańsk", "Jasień", "ul. Kartuska 300",
                        "56.80", "559000.00", 3,
                        "Mieszkanie w stanie deweloperskim, oddane w 2025 roku. Miejsce postojowe w hali garażowej.",
                        PropertyType.APARTMENT, "/images/offers/5.jpg"
                ),
                activeOffer(
                        "Apartament w Orłowie",
                        "Gdynia", "Orłowo", "ul. Orłowska 12",
                        "82.00", "1450000.00", 3,
                        "Wykończony apartament w kameralnym budynku, blisko klifu i molo w Orłowie.",
                        PropertyType.APARTMENT, "/images/offers/6.jpg"
                ),
                activeOffer(
                        "Mieszkanie w centrum Gdyni",
                        "Gdynia", "Śródmieście", "ul. Świętojańska 66",
                        "51.30", "679000.00", 2,
                        "Mieszkanie w zabytkowej kamienicy przy głównej ulicy, wysokie sufity i drewniane podłogi.",
                        PropertyType.APARTMENT, "/images/offers/7.jpg"
                ),
                activeOffer(
                        "Rodzinne mieszkanie w Redłowie",
                        "Gdynia", "Redłowo", "ul. Legionów 101",
                        "73.40", "799000.00", 4,
                        "Cztery pokoje, osobna kuchnia i dwie łazienki. W pobliżu szkoły i przystanek SKM.",
                        PropertyType.APARTMENT, "/images/offers/8.jpg"
                ),
                activeOffer(
                        "Mieszkanie przy Monciaku",
                        "Sopot", "Dolny Sopot", "ul. Bohaterów Monte Cassino 30",
                        "43.00", "990000.00", 2,
                        "Mieszkanie w ścisłym centrum Sopotu, kilka minut od plaży i molo.",
                        PropertyType.APARTMENT, null
                ),
                soldOffer(
                        "Kawalerka we Wrzeszczu",
                        "Gdańsk", "Wrzeszcz", "ul. Jaśkowa Dolina 15",
                        "31.50", "449000.00", 1,
                        "Kawalerka po remoncie w spokojnej okolicy, blisko Parku Jaśkowa Dolina.",
                        PropertyType.STUDIO, null
                ),
                soldOffer(
                        "Mieszkanie na Chyloni",
                        "Gdynia", "Chylonia", "ul. Morska 250",
                        "48.00", "455000.00", 2,
                        "Dwa pokoje z balkonem, dobry dojazd do centrum Gdyni.",
                        PropertyType.APARTMENT, null
                ),
                soldOffer(
                        "Dom w Kamiennym Potoku",
                        "Sopot", "Kamienny Potok", "ul. Kolberga 4",
                        "126.00", "2350000.00", 5,
                        "Dom z dużym ogrodem przy granicy z lasem, dwa poziomy i taras.",
                        PropertyType.HOUSE, null
                )
        );
    }

    private Offer activeOffer(
            String title,
            String city,
            String district,
            String street,
            String area,
            String price,
            int numberOfRooms,
            String description,
            PropertyType propertyType,
            String imageUrl
    ) {
        return Offer.builder()
                .title(title)
                .city(city)
                .district(district)
                .street(street)
                .area(new BigDecimal(area))
                .price(new BigDecimal(price))
                .numberOfRooms(numberOfRooms)
                .description(description)
                .propertyType(propertyType)
                .imageUrl(imageUrl)
                .build();
    }

    private Offer soldOffer(
            String title,
            String city,
            String district,
            String street,
            String area,
            String price,
            int numberOfRooms,
            String description,
            PropertyType propertyType,
            String imageUrl
    ) {
        Offer offer = activeOffer(title, city, district, street, area, price, numberOfRooms, description, propertyType, imageUrl);
        offer.setStatus(OfferStatus.SOLD);
        return offer;
    }
}
