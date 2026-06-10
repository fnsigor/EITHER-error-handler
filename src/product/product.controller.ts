import { Request, Response } from "express";
import { CreateProductUseCase } from "./create-product.useCase";

export class ProductController {
  async create(request: Request, response: Response) {
    const { body } = request;

    const createProductUseCase = new CreateProductUseCase();

    const result = await createProductUseCase.handle(body);

    if (result.isLeft()) {
      return response
        .status(result.value.statusCode)
        .json(result.value.message);
    }

    return response.json(result.value);
  }
}
