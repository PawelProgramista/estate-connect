
package pl.estateconnect.admin;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class AdminUserInitializer implements CommandLineRunner {

    private final AdminUserRepository adminUserRepository;
    private final PasswordEncoder passwordEncoder;

    @Value("${app.admin.username}")
    private String adminUsername;

    @Value("${app.admin.password}")
    private String adminPassword;

    public AdminUserInitializer(
            AdminUserRepository adminUserRepository,
            PasswordEncoder passwordEncoder
    ) {
        this.adminUserRepository = adminUserRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) {
        if (adminUserRepository.count() == 0) {

            if (adminUsername == null || adminUsername.isBlank()) {
                throw new IllegalStateException(
                        "Admin username must be configured"
                );
            }

            if (adminPassword == null || adminPassword.isBlank()) {
                throw new IllegalStateException(
                        "Admin password must be configured using ADMIN_PASSWORD"
                );
            }

            AdminUser admin = new AdminUser(
                    adminUsername,
                    passwordEncoder.encode(adminPassword)
            );

            adminUserRepository.save(admin);
        }
    }
}
