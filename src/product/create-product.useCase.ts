import { randomUUID } from "crypto";
import { Either, left, right } from "../errors/either";
import { RequiredParametersError } from "../errors/required-parameters";

type ProductRequest = {
  barCode: string;
  price: number;
  quantity: number;
  name: string;
};

type ProductResponse = ProductRequest & {
  id: string;
};

type Response = Either<RequiredParametersError, ProductResponse>;

export class CreateProductUseCase {
  async handle(data: ProductRequest): Promise<Response> {
    if (!data.barCode) {
      return left(
        new RequiredParametersError("Codigo de barrar é obrigatorio", 400),
      );
    }

    return right({
      ...data,
      id: randomUUID(),
    });
  }
}
