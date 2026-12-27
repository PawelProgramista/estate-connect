
package pl.estateconnect.admin;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertSame;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.verifyNoInteractions;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class AdminAuthServiceTests {

    @Mock
    private AdminUserRepository adminUserRepository;

    @Mock
    private PasswordEncoder passwordEncoder;

    @InjectMocks
    private AdminAuthService adminAuthService;

    @Test
    void shouldAuthenticateAdminWithValidCredentials() {
        AdminLoginRequest request = new AdminLoginRequest("admin", "secret123");
        AdminUser admin = new AdminUser("admin", "hashedPassword");

        when(adminUserRepository.findByUsername("admin"))
                .thenReturn(Optional.of(admin));
        when(passwordEncoder.matches("secret123", "hashedPassword"))
                .thenReturn(true);

        AdminUser result = adminAuthService.authenticate(request);

        assertSame(admin, result);
        verify(adminUserRepository).findByUsername("admin");
        verify(passwordEncoder).matches("secret123", "hashedPassword");
    }

    @Test
    void shouldRejectUnknownUsername() {
        AdminLoginRequest request = new AdminLoginRequest("unknown", "secret123");

        when(adminUserRepository.findByUsername("unknown"))
                .thenReturn(Optional.empty());

        assertThrows(
                BadCredentialsException.class,
                () -> adminAuthService.authenticate(request)
        );

        verifyNoInteractions(passwordEncoder);
    }

    @Test
    void shouldRejectIncorrectPassword() {
        AdminLoginRequest request = new AdminLoginRequest("admin", "wrongPassword");
        AdminUser admin = new AdminUser("admin", "hashedPassword");

        when(adminUserRepository.findByUsername("admin"))
                .thenReturn(Optional.of(admin));
        when(passwordEncoder.matches("wrongPassword", "hashedPassword"))
                .thenReturn(false);

        assertThrows(
                BadCredentialsException.class,
                () -> adminAuthService.authenticate(request)
        );
    }

    @Test
    void shouldRejectNullRequest() {
        assertThrows(
                BadCredentialsException.class,
                () -> adminAuthService.authenticate(null)
        );

        verifyNoInteractions(adminUserRepository, passwordEncoder);
    }
}
