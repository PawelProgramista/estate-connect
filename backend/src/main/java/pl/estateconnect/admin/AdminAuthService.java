
package pl.estateconnect.admin;

import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AdminAuthService {

    private final AdminUserRepository adminUserRepository;
    private final PasswordEncoder passwordEncoder;

    public AdminUser authenticate(AdminLoginRequest request) {

        if (request == null
                || request.username() == null
                || request.password() == null) {
            throw new BadCredentialsException("Invalid username or password");
        }

        AdminUser admin = adminUserRepository.findByUsername(request.username())
                .orElseThrow(() -> new BadCredentialsException(
                        "Invalid username or password"
                ));

        if (!passwordEncoder.matches(request.password(), admin.getPasswordHash())) {
            throw new BadCredentialsException("Invalid username or password");
        }

        return admin;
    }
}
