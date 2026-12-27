
package pl.estateconnect.admin;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.webmvc.test.autoconfigure.WebMvcTest;
import org.springframework.context.annotation.Import;
import org.springframework.http.MediaType;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;
import pl.estateconnect.error.GlobalExceptionHandler;

import static org.hamcrest.Matchers.containsString;
import static org.mockito.Mockito.when;
import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.csrf;
import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.user;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.header;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@WebMvcTest(AdminAuthController.class)
@Import({SecurityConfig.class, GlobalExceptionHandler.class})
class AdminAuthControllerTests {

    @Autowired
    private MockMvc mockMvc;

    @MockitoBean
    private AdminAuthService adminAuthService;

    @Test
    void shouldLoginWithoutCsrfToken() throws Exception {
        String requestBody = """
                {
                  "username": "admin",
                  "password": "secret123"
                }
                """;

        when(adminAuthService.authenticate(
                new AdminLoginRequest("admin", "secret123")
        )).thenReturn(new AdminUser("admin", "hashedPassword"));

        mockMvc.perform(post("/api/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(requestBody))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.username").value("admin"));
    }

    @Test
    void shouldReturnUnauthorizedForInvalidCredentials() throws Exception {
        String requestBody = """
                {
                  "username": "admin",
                  "password": "wrongPassword"
                }
                """;

        when(adminAuthService.authenticate(
                new AdminLoginRequest("admin", "wrongPassword")
        )).thenThrow(new org.springframework.security.authentication.BadCredentialsException(
                "Invalid username or password"
        ));

        mockMvc.perform(post("/api/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(requestBody))
                .andExpect(status().isUnauthorized());
    }

    @Test
    void shouldReturnUnauthorizedWhenNotAuthenticated() throws Exception {
        mockMvc.perform(get("/api/auth/me"))
                .andExpect(status().isUnauthorized());
    }

    @Test
    void shouldSetXsrfTokenCookie() throws Exception {
        mockMvc.perform(get("/api/auth/me"))
                .andExpect(status().isUnauthorized())
                .andExpect(header().string(
                        "Set-Cookie",
                        containsString("XSRF-TOKEN=")
                ));
    }

    @Test
    void shouldReturnUsernameForAuthenticatedAdmin() throws Exception {
        mockMvc.perform(get("/api/auth/me")
                        .with(user("admin")))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.username").value("admin"));
    }

    @Test
    void shouldRejectLogoutWithoutCsrfToken() throws Exception {
        mockMvc.perform(post("/api/auth/logout")
                        .with(user("admin")))
                .andExpect(status().isForbidden());
    }

    @Test
    void shouldLogoutAuthenticatedAdminWithCsrfToken() throws Exception {
        mockMvc.perform(post("/api/auth/logout")
                        .with(user("admin"))
                        .with(csrf()))
                .andExpect(status().isNoContent());
    }
}
