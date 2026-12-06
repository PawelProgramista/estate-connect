package pl.estateconnect.error;

import java.util.List;

public record ValidationErrorResponse(List<FieldValidationError> errors) {
}
