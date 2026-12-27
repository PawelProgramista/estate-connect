package pl.estateconnect.offer;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/admin/offers")
@RequiredArgsConstructor
public class AdminOfferController {

    private final AdminOfferService adminOfferService;

    @GetMapping
    public List<OfferDto> getAllOffers(@Valid OfferFilterRequest filter) {
        return adminOfferService.adminFindOffers(filter);
    }

    @GetMapping("/{id}")
    public ResponseEntity<OfferDto> getById(@PathVariable Long id) {
        return adminOfferService.adminFindById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public OfferDto create(@Valid @RequestBody AdminOfferCreateRequest request) {
        return adminOfferService.adminCreateOffer(request);
    }

    @PutMapping("/{id}")
    public ResponseEntity<OfferDto> update(
            @PathVariable Long id,
            @Valid @RequestBody AdminOfferUpdateRequest request
    ) {
        return adminOfferService.adminUpdateOffer(id, request)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<OfferDto> updateStatus(
            @PathVariable Long id,
            @Valid @RequestBody AdminOfferPatchRequest request
    ) {
        return adminOfferService.adminUpdateOfferStatus(id, request)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) {
        adminOfferService.adminDeleteOffer(id);
    }
}
