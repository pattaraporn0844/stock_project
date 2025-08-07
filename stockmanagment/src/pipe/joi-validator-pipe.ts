import { PipeTransform, BadRequestException } from '@nestjs/common';
import { ObjectSchema } from 'joi';

export class JoiValidationPipe implements PipeTransform {
  constructor(private schema: ObjectSchema) {}
  transform(object: any) {
    const result = this.schema.validate(object, { abortEarly: false });
    if (result.error) {
      const errorMessages = result.error.details.map((error) => error.message);
      throw new BadRequestException({
        message: 'Validation failed',
        errors: errorMessages,
      });
    } else {
      return result.value;
    }
  }
}
