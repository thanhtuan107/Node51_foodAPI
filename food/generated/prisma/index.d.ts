
/**
 * Client
**/

import * as runtime from './runtime/library.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model Users
 * 
 */
export type Users = $Result.DefaultSelection<Prisma.$UsersPayload>
/**
 * Model FoodTypes
 * 
 */
export type FoodTypes = $Result.DefaultSelection<Prisma.$FoodTypesPayload>
/**
 * Model Foods
 * 
 */
export type Foods = $Result.DefaultSelection<Prisma.$FoodsPayload>
/**
 * Model LikeRestaurants
 * 
 */
export type LikeRestaurants = $Result.DefaultSelection<Prisma.$LikeRestaurantsPayload>
/**
 * Model Orders
 * 
 */
export type Orders = $Result.DefaultSelection<Prisma.$OrdersPayload>
/**
 * Model RateRestaurants
 * 
 */
export type RateRestaurants = $Result.DefaultSelection<Prisma.$RateRestaurantsPayload>
/**
 * Model Restaurants
 * 
 */
export type Restaurants = $Result.DefaultSelection<Prisma.$RestaurantsPayload>
/**
 * Model SubFoods
 * 
 */
export type SubFoods = $Result.DefaultSelection<Prisma.$SubFoodsPayload>

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more Users
 * const users = await prisma.users.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  const U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   *
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient()
   * // Fetch zero or more Users
   * const users = await prisma.users.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/concepts/components/prisma-client/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>


  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.users`: Exposes CRUD operations for the **Users** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Users
    * const users = await prisma.users.findMany()
    * ```
    */
  get users(): Prisma.UsersDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.foodTypes`: Exposes CRUD operations for the **FoodTypes** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more FoodTypes
    * const foodTypes = await prisma.foodTypes.findMany()
    * ```
    */
  get foodTypes(): Prisma.FoodTypesDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.foods`: Exposes CRUD operations for the **Foods** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Foods
    * const foods = await prisma.foods.findMany()
    * ```
    */
  get foods(): Prisma.FoodsDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.likeRestaurants`: Exposes CRUD operations for the **LikeRestaurants** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more LikeRestaurants
    * const likeRestaurants = await prisma.likeRestaurants.findMany()
    * ```
    */
  get likeRestaurants(): Prisma.LikeRestaurantsDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.orders`: Exposes CRUD operations for the **Orders** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Orders
    * const orders = await prisma.orders.findMany()
    * ```
    */
  get orders(): Prisma.OrdersDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.rateRestaurants`: Exposes CRUD operations for the **RateRestaurants** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more RateRestaurants
    * const rateRestaurants = await prisma.rateRestaurants.findMany()
    * ```
    */
  get rateRestaurants(): Prisma.RateRestaurantsDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.restaurants`: Exposes CRUD operations for the **Restaurants** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Restaurants
    * const restaurants = await prisma.restaurants.findMany()
    * ```
    */
  get restaurants(): Prisma.RestaurantsDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.subFoods`: Exposes CRUD operations for the **SubFoods** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more SubFoods
    * const subFoods = await prisma.subFoods.findMany()
    * ```
    */
  get subFoods(): Prisma.SubFoodsDelegate<ExtArgs, ClientOptions>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
   * Metrics
   */
  export type Metrics = runtime.Metrics
  export type Metric<T> = runtime.Metric<T>
  export type MetricHistogram = runtime.MetricHistogram
  export type MetricHistogramBucket = runtime.MetricHistogramBucket

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 6.14.0
   * Query Engine version: 717184b7b35ea05dfa71a3236b7af656013e1e49
   */
  export type PrismaVersion = {
    client: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      (Without<T, U> & U) | (Without<U, T> & T)
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? P : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    Users: 'Users',
    FoodTypes: 'FoodTypes',
    Foods: 'Foods',
    LikeRestaurants: 'LikeRestaurants',
    Orders: 'Orders',
    RateRestaurants: 'RateRestaurants',
    Restaurants: 'Restaurants',
    SubFoods: 'SubFoods'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]


  export type Datasources = {
    db?: Datasource
  }

  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "users" | "foodTypes" | "foods" | "likeRestaurants" | "orders" | "rateRestaurants" | "restaurants" | "subFoods"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      Users: {
        payload: Prisma.$UsersPayload<ExtArgs>
        fields: Prisma.UsersFieldRefs
        operations: {
          findUnique: {
            args: Prisma.UsersFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsersPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.UsersFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsersPayload>
          }
          findFirst: {
            args: Prisma.UsersFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsersPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.UsersFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsersPayload>
          }
          findMany: {
            args: Prisma.UsersFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsersPayload>[]
          }
          create: {
            args: Prisma.UsersCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsersPayload>
          }
          createMany: {
            args: Prisma.UsersCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.UsersDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsersPayload>
          }
          update: {
            args: Prisma.UsersUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsersPayload>
          }
          deleteMany: {
            args: Prisma.UsersDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.UsersUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.UsersUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsersPayload>
          }
          aggregate: {
            args: Prisma.UsersAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateUsers>
          }
          groupBy: {
            args: Prisma.UsersGroupByArgs<ExtArgs>
            result: $Utils.Optional<UsersGroupByOutputType>[]
          }
          count: {
            args: Prisma.UsersCountArgs<ExtArgs>
            result: $Utils.Optional<UsersCountAggregateOutputType> | number
          }
        }
      }
      FoodTypes: {
        payload: Prisma.$FoodTypesPayload<ExtArgs>
        fields: Prisma.FoodTypesFieldRefs
        operations: {
          findUnique: {
            args: Prisma.FoodTypesFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FoodTypesPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.FoodTypesFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FoodTypesPayload>
          }
          findFirst: {
            args: Prisma.FoodTypesFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FoodTypesPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.FoodTypesFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FoodTypesPayload>
          }
          findMany: {
            args: Prisma.FoodTypesFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FoodTypesPayload>[]
          }
          create: {
            args: Prisma.FoodTypesCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FoodTypesPayload>
          }
          createMany: {
            args: Prisma.FoodTypesCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.FoodTypesDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FoodTypesPayload>
          }
          update: {
            args: Prisma.FoodTypesUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FoodTypesPayload>
          }
          deleteMany: {
            args: Prisma.FoodTypesDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.FoodTypesUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.FoodTypesUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FoodTypesPayload>
          }
          aggregate: {
            args: Prisma.FoodTypesAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateFoodTypes>
          }
          groupBy: {
            args: Prisma.FoodTypesGroupByArgs<ExtArgs>
            result: $Utils.Optional<FoodTypesGroupByOutputType>[]
          }
          count: {
            args: Prisma.FoodTypesCountArgs<ExtArgs>
            result: $Utils.Optional<FoodTypesCountAggregateOutputType> | number
          }
        }
      }
      Foods: {
        payload: Prisma.$FoodsPayload<ExtArgs>
        fields: Prisma.FoodsFieldRefs
        operations: {
          findUnique: {
            args: Prisma.FoodsFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FoodsPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.FoodsFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FoodsPayload>
          }
          findFirst: {
            args: Prisma.FoodsFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FoodsPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.FoodsFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FoodsPayload>
          }
          findMany: {
            args: Prisma.FoodsFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FoodsPayload>[]
          }
          create: {
            args: Prisma.FoodsCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FoodsPayload>
          }
          createMany: {
            args: Prisma.FoodsCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.FoodsDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FoodsPayload>
          }
          update: {
            args: Prisma.FoodsUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FoodsPayload>
          }
          deleteMany: {
            args: Prisma.FoodsDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.FoodsUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.FoodsUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FoodsPayload>
          }
          aggregate: {
            args: Prisma.FoodsAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateFoods>
          }
          groupBy: {
            args: Prisma.FoodsGroupByArgs<ExtArgs>
            result: $Utils.Optional<FoodsGroupByOutputType>[]
          }
          count: {
            args: Prisma.FoodsCountArgs<ExtArgs>
            result: $Utils.Optional<FoodsCountAggregateOutputType> | number
          }
        }
      }
      LikeRestaurants: {
        payload: Prisma.$LikeRestaurantsPayload<ExtArgs>
        fields: Prisma.LikeRestaurantsFieldRefs
        operations: {
          findUnique: {
            args: Prisma.LikeRestaurantsFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LikeRestaurantsPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.LikeRestaurantsFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LikeRestaurantsPayload>
          }
          findFirst: {
            args: Prisma.LikeRestaurantsFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LikeRestaurantsPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.LikeRestaurantsFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LikeRestaurantsPayload>
          }
          findMany: {
            args: Prisma.LikeRestaurantsFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LikeRestaurantsPayload>[]
          }
          create: {
            args: Prisma.LikeRestaurantsCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LikeRestaurantsPayload>
          }
          createMany: {
            args: Prisma.LikeRestaurantsCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.LikeRestaurantsDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LikeRestaurantsPayload>
          }
          update: {
            args: Prisma.LikeRestaurantsUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LikeRestaurantsPayload>
          }
          deleteMany: {
            args: Prisma.LikeRestaurantsDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.LikeRestaurantsUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.LikeRestaurantsUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LikeRestaurantsPayload>
          }
          aggregate: {
            args: Prisma.LikeRestaurantsAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateLikeRestaurants>
          }
          groupBy: {
            args: Prisma.LikeRestaurantsGroupByArgs<ExtArgs>
            result: $Utils.Optional<LikeRestaurantsGroupByOutputType>[]
          }
          count: {
            args: Prisma.LikeRestaurantsCountArgs<ExtArgs>
            result: $Utils.Optional<LikeRestaurantsCountAggregateOutputType> | number
          }
        }
      }
      Orders: {
        payload: Prisma.$OrdersPayload<ExtArgs>
        fields: Prisma.OrdersFieldRefs
        operations: {
          findUnique: {
            args: Prisma.OrdersFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrdersPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.OrdersFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrdersPayload>
          }
          findFirst: {
            args: Prisma.OrdersFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrdersPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.OrdersFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrdersPayload>
          }
          findMany: {
            args: Prisma.OrdersFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrdersPayload>[]
          }
          create: {
            args: Prisma.OrdersCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrdersPayload>
          }
          createMany: {
            args: Prisma.OrdersCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.OrdersDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrdersPayload>
          }
          update: {
            args: Prisma.OrdersUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrdersPayload>
          }
          deleteMany: {
            args: Prisma.OrdersDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.OrdersUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.OrdersUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrdersPayload>
          }
          aggregate: {
            args: Prisma.OrdersAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateOrders>
          }
          groupBy: {
            args: Prisma.OrdersGroupByArgs<ExtArgs>
            result: $Utils.Optional<OrdersGroupByOutputType>[]
          }
          count: {
            args: Prisma.OrdersCountArgs<ExtArgs>
            result: $Utils.Optional<OrdersCountAggregateOutputType> | number
          }
        }
      }
      RateRestaurants: {
        payload: Prisma.$RateRestaurantsPayload<ExtArgs>
        fields: Prisma.RateRestaurantsFieldRefs
        operations: {
          findUnique: {
            args: Prisma.RateRestaurantsFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RateRestaurantsPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.RateRestaurantsFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RateRestaurantsPayload>
          }
          findFirst: {
            args: Prisma.RateRestaurantsFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RateRestaurantsPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.RateRestaurantsFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RateRestaurantsPayload>
          }
          findMany: {
            args: Prisma.RateRestaurantsFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RateRestaurantsPayload>[]
          }
          create: {
            args: Prisma.RateRestaurantsCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RateRestaurantsPayload>
          }
          createMany: {
            args: Prisma.RateRestaurantsCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.RateRestaurantsDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RateRestaurantsPayload>
          }
          update: {
            args: Prisma.RateRestaurantsUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RateRestaurantsPayload>
          }
          deleteMany: {
            args: Prisma.RateRestaurantsDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.RateRestaurantsUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.RateRestaurantsUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RateRestaurantsPayload>
          }
          aggregate: {
            args: Prisma.RateRestaurantsAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateRateRestaurants>
          }
          groupBy: {
            args: Prisma.RateRestaurantsGroupByArgs<ExtArgs>
            result: $Utils.Optional<RateRestaurantsGroupByOutputType>[]
          }
          count: {
            args: Prisma.RateRestaurantsCountArgs<ExtArgs>
            result: $Utils.Optional<RateRestaurantsCountAggregateOutputType> | number
          }
        }
      }
      Restaurants: {
        payload: Prisma.$RestaurantsPayload<ExtArgs>
        fields: Prisma.RestaurantsFieldRefs
        operations: {
          findUnique: {
            args: Prisma.RestaurantsFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RestaurantsPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.RestaurantsFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RestaurantsPayload>
          }
          findFirst: {
            args: Prisma.RestaurantsFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RestaurantsPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.RestaurantsFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RestaurantsPayload>
          }
          findMany: {
            args: Prisma.RestaurantsFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RestaurantsPayload>[]
          }
          create: {
            args: Prisma.RestaurantsCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RestaurantsPayload>
          }
          createMany: {
            args: Prisma.RestaurantsCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.RestaurantsDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RestaurantsPayload>
          }
          update: {
            args: Prisma.RestaurantsUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RestaurantsPayload>
          }
          deleteMany: {
            args: Prisma.RestaurantsDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.RestaurantsUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.RestaurantsUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RestaurantsPayload>
          }
          aggregate: {
            args: Prisma.RestaurantsAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateRestaurants>
          }
          groupBy: {
            args: Prisma.RestaurantsGroupByArgs<ExtArgs>
            result: $Utils.Optional<RestaurantsGroupByOutputType>[]
          }
          count: {
            args: Prisma.RestaurantsCountArgs<ExtArgs>
            result: $Utils.Optional<RestaurantsCountAggregateOutputType> | number
          }
        }
      }
      SubFoods: {
        payload: Prisma.$SubFoodsPayload<ExtArgs>
        fields: Prisma.SubFoodsFieldRefs
        operations: {
          findUnique: {
            args: Prisma.SubFoodsFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SubFoodsPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.SubFoodsFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SubFoodsPayload>
          }
          findFirst: {
            args: Prisma.SubFoodsFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SubFoodsPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.SubFoodsFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SubFoodsPayload>
          }
          findMany: {
            args: Prisma.SubFoodsFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SubFoodsPayload>[]
          }
          create: {
            args: Prisma.SubFoodsCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SubFoodsPayload>
          }
          createMany: {
            args: Prisma.SubFoodsCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.SubFoodsDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SubFoodsPayload>
          }
          update: {
            args: Prisma.SubFoodsUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SubFoodsPayload>
          }
          deleteMany: {
            args: Prisma.SubFoodsDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.SubFoodsUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.SubFoodsUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SubFoodsPayload>
          }
          aggregate: {
            args: Prisma.SubFoodsAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateSubFoods>
          }
          groupBy: {
            args: Prisma.SubFoodsGroupByArgs<ExtArgs>
            result: $Utils.Optional<SubFoodsGroupByOutputType>[]
          }
          count: {
            args: Prisma.SubFoodsCountArgs<ExtArgs>
            result: $Utils.Optional<SubFoodsCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasources?: Datasources
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasourceUrl?: string
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Shorthand for `emit: 'stdout'`
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events only
     * log: [
     *   { emit: 'event', level: 'query' },
     *   { emit: 'event', level: 'info' },
     *   { emit: 'event', level: 'warn' }
     *   { emit: 'event', level: 'error' }
     * ]
     * 
     * / Emit as events and log to stdout
     * og: [
     *  { emit: 'stdout', level: 'query' },
     *  { emit: 'stdout', level: 'info' },
     *  { emit: 'stdout', level: 'warn' }
     *  { emit: 'stdout', level: 'error' }
     * 
     * ```
     * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/logging#the-log-option).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
    /**
     * Global configuration for omitting model fields by default.
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: Prisma.GlobalOmitConfig
  }
  export type GlobalOmitConfig = {
    users?: UsersOmit
    foodTypes?: FoodTypesOmit
    foods?: FoodsOmit
    likeRestaurants?: LikeRestaurantsOmit
    orders?: OrdersOmit
    rateRestaurants?: RateRestaurantsOmit
    restaurants?: RestaurantsOmit
    subFoods?: SubFoodsOmit
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;

  export type GetLogType<T> = CheckIsLogLevel<
    T extends LogDefinition ? T['level'] : T
  >;

  export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition>
    ? GetLogType<T[number]>
    : never;

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'updateManyAndReturn'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type UsersCountOutputType
   */

  export type UsersCountOutputType = {
    LikeRestaurants: number
    Orders: number
    RateRestaurants: number
  }

  export type UsersCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    LikeRestaurants?: boolean | UsersCountOutputTypeCountLikeRestaurantsArgs
    Orders?: boolean | UsersCountOutputTypeCountOrdersArgs
    RateRestaurants?: boolean | UsersCountOutputTypeCountRateRestaurantsArgs
  }

  // Custom InputTypes
  /**
   * UsersCountOutputType without action
   */
  export type UsersCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UsersCountOutputType
     */
    select?: UsersCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * UsersCountOutputType without action
   */
  export type UsersCountOutputTypeCountLikeRestaurantsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: LikeRestaurantsWhereInput
  }

  /**
   * UsersCountOutputType without action
   */
  export type UsersCountOutputTypeCountOrdersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: OrdersWhereInput
  }

  /**
   * UsersCountOutputType without action
   */
  export type UsersCountOutputTypeCountRateRestaurantsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RateRestaurantsWhereInput
  }


  /**
   * Count Type FoodTypesCountOutputType
   */

  export type FoodTypesCountOutputType = {
    Foods: number
  }

  export type FoodTypesCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    Foods?: boolean | FoodTypesCountOutputTypeCountFoodsArgs
  }

  // Custom InputTypes
  /**
   * FoodTypesCountOutputType without action
   */
  export type FoodTypesCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FoodTypesCountOutputType
     */
    select?: FoodTypesCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * FoodTypesCountOutputType without action
   */
  export type FoodTypesCountOutputTypeCountFoodsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: FoodsWhereInput
  }


  /**
   * Count Type FoodsCountOutputType
   */

  export type FoodsCountOutputType = {
    Orders: number
    SubFoods: number
  }

  export type FoodsCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    Orders?: boolean | FoodsCountOutputTypeCountOrdersArgs
    SubFoods?: boolean | FoodsCountOutputTypeCountSubFoodsArgs
  }

  // Custom InputTypes
  /**
   * FoodsCountOutputType without action
   */
  export type FoodsCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FoodsCountOutputType
     */
    select?: FoodsCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * FoodsCountOutputType without action
   */
  export type FoodsCountOutputTypeCountOrdersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: OrdersWhereInput
  }

  /**
   * FoodsCountOutputType without action
   */
  export type FoodsCountOutputTypeCountSubFoodsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SubFoodsWhereInput
  }


  /**
   * Count Type RestaurantsCountOutputType
   */

  export type RestaurantsCountOutputType = {
    LikeRestaurants: number
    RateRestaurants: number
  }

  export type RestaurantsCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    LikeRestaurants?: boolean | RestaurantsCountOutputTypeCountLikeRestaurantsArgs
    RateRestaurants?: boolean | RestaurantsCountOutputTypeCountRateRestaurantsArgs
  }

  // Custom InputTypes
  /**
   * RestaurantsCountOutputType without action
   */
  export type RestaurantsCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RestaurantsCountOutputType
     */
    select?: RestaurantsCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * RestaurantsCountOutputType without action
   */
  export type RestaurantsCountOutputTypeCountLikeRestaurantsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: LikeRestaurantsWhereInput
  }

  /**
   * RestaurantsCountOutputType without action
   */
  export type RestaurantsCountOutputTypeCountRateRestaurantsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RateRestaurantsWhereInput
  }


  /**
   * Models
   */

  /**
   * Model Users
   */

  export type AggregateUsers = {
    _count: UsersCountAggregateOutputType | null
    _avg: UsersAvgAggregateOutputType | null
    _sum: UsersSumAggregateOutputType | null
    _min: UsersMinAggregateOutputType | null
    _max: UsersMaxAggregateOutputType | null
  }

  export type UsersAvgAggregateOutputType = {
    id: number | null
    deletedBy: number | null
  }

  export type UsersSumAggregateOutputType = {
    id: number | null
    deletedBy: number | null
  }

  export type UsersMinAggregateOutputType = {
    id: number | null
    fullName: string | null
    email: string | null
    password: string | null
    deletedBy: number | null
    isDeleted: boolean | null
    deletedAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type UsersMaxAggregateOutputType = {
    id: number | null
    fullName: string | null
    email: string | null
    password: string | null
    deletedBy: number | null
    isDeleted: boolean | null
    deletedAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type UsersCountAggregateOutputType = {
    id: number
    fullName: number
    email: number
    password: number
    deletedBy: number
    isDeleted: number
    deletedAt: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type UsersAvgAggregateInputType = {
    id?: true
    deletedBy?: true
  }

  export type UsersSumAggregateInputType = {
    id?: true
    deletedBy?: true
  }

  export type UsersMinAggregateInputType = {
    id?: true
    fullName?: true
    email?: true
    password?: true
    deletedBy?: true
    isDeleted?: true
    deletedAt?: true
    createdAt?: true
    updatedAt?: true
  }

  export type UsersMaxAggregateInputType = {
    id?: true
    fullName?: true
    email?: true
    password?: true
    deletedBy?: true
    isDeleted?: true
    deletedAt?: true
    createdAt?: true
    updatedAt?: true
  }

  export type UsersCountAggregateInputType = {
    id?: true
    fullName?: true
    email?: true
    password?: true
    deletedBy?: true
    isDeleted?: true
    deletedAt?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type UsersAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Users to aggregate.
     */
    where?: UsersWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UsersOrderByWithRelationInput | UsersOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: UsersWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Users
    **/
    _count?: true | UsersCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: UsersAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: UsersSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: UsersMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: UsersMaxAggregateInputType
  }

  export type GetUsersAggregateType<T extends UsersAggregateArgs> = {
        [P in keyof T & keyof AggregateUsers]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateUsers[P]>
      : GetScalarType<T[P], AggregateUsers[P]>
  }




  export type UsersGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UsersWhereInput
    orderBy?: UsersOrderByWithAggregationInput | UsersOrderByWithAggregationInput[]
    by: UsersScalarFieldEnum[] | UsersScalarFieldEnum
    having?: UsersScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: UsersCountAggregateInputType | true
    _avg?: UsersAvgAggregateInputType
    _sum?: UsersSumAggregateInputType
    _min?: UsersMinAggregateInputType
    _max?: UsersMaxAggregateInputType
  }

  export type UsersGroupByOutputType = {
    id: number
    fullName: string | null
    email: string | null
    password: string | null
    deletedBy: number
    isDeleted: boolean
    deletedAt: Date
    createdAt: Date
    updatedAt: Date
    _count: UsersCountAggregateOutputType | null
    _avg: UsersAvgAggregateOutputType | null
    _sum: UsersSumAggregateOutputType | null
    _min: UsersMinAggregateOutputType | null
    _max: UsersMaxAggregateOutputType | null
  }

  type GetUsersGroupByPayload<T extends UsersGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<UsersGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof UsersGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], UsersGroupByOutputType[P]>
            : GetScalarType<T[P], UsersGroupByOutputType[P]>
        }
      >
    >


  export type UsersSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    fullName?: boolean
    email?: boolean
    password?: boolean
    deletedBy?: boolean
    isDeleted?: boolean
    deletedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    LikeRestaurants?: boolean | Users$LikeRestaurantsArgs<ExtArgs>
    Orders?: boolean | Users$OrdersArgs<ExtArgs>
    RateRestaurants?: boolean | Users$RateRestaurantsArgs<ExtArgs>
    _count?: boolean | UsersCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["users"]>



  export type UsersSelectScalar = {
    id?: boolean
    fullName?: boolean
    email?: boolean
    password?: boolean
    deletedBy?: boolean
    isDeleted?: boolean
    deletedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type UsersOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "fullName" | "email" | "password" | "deletedBy" | "isDeleted" | "deletedAt" | "createdAt" | "updatedAt", ExtArgs["result"]["users"]>
  export type UsersInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    LikeRestaurants?: boolean | Users$LikeRestaurantsArgs<ExtArgs>
    Orders?: boolean | Users$OrdersArgs<ExtArgs>
    RateRestaurants?: boolean | Users$RateRestaurantsArgs<ExtArgs>
    _count?: boolean | UsersCountOutputTypeDefaultArgs<ExtArgs>
  }

  export type $UsersPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Users"
    objects: {
      LikeRestaurants: Prisma.$LikeRestaurantsPayload<ExtArgs>[]
      Orders: Prisma.$OrdersPayload<ExtArgs>[]
      RateRestaurants: Prisma.$RateRestaurantsPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      fullName: string | null
      email: string | null
      password: string | null
      deletedBy: number
      isDeleted: boolean
      deletedAt: Date
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["users"]>
    composites: {}
  }

  type UsersGetPayload<S extends boolean | null | undefined | UsersDefaultArgs> = $Result.GetResult<Prisma.$UsersPayload, S>

  type UsersCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<UsersFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: UsersCountAggregateInputType | true
    }

  export interface UsersDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Users'], meta: { name: 'Users' } }
    /**
     * Find zero or one Users that matches the filter.
     * @param {UsersFindUniqueArgs} args - Arguments to find a Users
     * @example
     * // Get one Users
     * const users = await prisma.users.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends UsersFindUniqueArgs>(args: SelectSubset<T, UsersFindUniqueArgs<ExtArgs>>): Prisma__UsersClient<$Result.GetResult<Prisma.$UsersPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Users that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {UsersFindUniqueOrThrowArgs} args - Arguments to find a Users
     * @example
     * // Get one Users
     * const users = await prisma.users.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends UsersFindUniqueOrThrowArgs>(args: SelectSubset<T, UsersFindUniqueOrThrowArgs<ExtArgs>>): Prisma__UsersClient<$Result.GetResult<Prisma.$UsersPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Users that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UsersFindFirstArgs} args - Arguments to find a Users
     * @example
     * // Get one Users
     * const users = await prisma.users.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends UsersFindFirstArgs>(args?: SelectSubset<T, UsersFindFirstArgs<ExtArgs>>): Prisma__UsersClient<$Result.GetResult<Prisma.$UsersPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Users that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UsersFindFirstOrThrowArgs} args - Arguments to find a Users
     * @example
     * // Get one Users
     * const users = await prisma.users.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends UsersFindFirstOrThrowArgs>(args?: SelectSubset<T, UsersFindFirstOrThrowArgs<ExtArgs>>): Prisma__UsersClient<$Result.GetResult<Prisma.$UsersPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Users that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UsersFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Users
     * const users = await prisma.users.findMany()
     * 
     * // Get first 10 Users
     * const users = await prisma.users.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const usersWithIdOnly = await prisma.users.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends UsersFindManyArgs>(args?: SelectSubset<T, UsersFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UsersPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Users.
     * @param {UsersCreateArgs} args - Arguments to create a Users.
     * @example
     * // Create one Users
     * const Users = await prisma.users.create({
     *   data: {
     *     // ... data to create a Users
     *   }
     * })
     * 
     */
    create<T extends UsersCreateArgs>(args: SelectSubset<T, UsersCreateArgs<ExtArgs>>): Prisma__UsersClient<$Result.GetResult<Prisma.$UsersPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Users.
     * @param {UsersCreateManyArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const users = await prisma.users.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends UsersCreateManyArgs>(args?: SelectSubset<T, UsersCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Users.
     * @param {UsersDeleteArgs} args - Arguments to delete one Users.
     * @example
     * // Delete one Users
     * const Users = await prisma.users.delete({
     *   where: {
     *     // ... filter to delete one Users
     *   }
     * })
     * 
     */
    delete<T extends UsersDeleteArgs>(args: SelectSubset<T, UsersDeleteArgs<ExtArgs>>): Prisma__UsersClient<$Result.GetResult<Prisma.$UsersPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Users.
     * @param {UsersUpdateArgs} args - Arguments to update one Users.
     * @example
     * // Update one Users
     * const users = await prisma.users.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends UsersUpdateArgs>(args: SelectSubset<T, UsersUpdateArgs<ExtArgs>>): Prisma__UsersClient<$Result.GetResult<Prisma.$UsersPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Users.
     * @param {UsersDeleteManyArgs} args - Arguments to filter Users to delete.
     * @example
     * // Delete a few Users
     * const { count } = await prisma.users.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends UsersDeleteManyArgs>(args?: SelectSubset<T, UsersDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UsersUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Users
     * const users = await prisma.users.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends UsersUpdateManyArgs>(args: SelectSubset<T, UsersUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Users.
     * @param {UsersUpsertArgs} args - Arguments to update or create a Users.
     * @example
     * // Update or create a Users
     * const users = await prisma.users.upsert({
     *   create: {
     *     // ... data to create a Users
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Users we want to update
     *   }
     * })
     */
    upsert<T extends UsersUpsertArgs>(args: SelectSubset<T, UsersUpsertArgs<ExtArgs>>): Prisma__UsersClient<$Result.GetResult<Prisma.$UsersPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UsersCountArgs} args - Arguments to filter Users to count.
     * @example
     * // Count the number of Users
     * const count = await prisma.users.count({
     *   where: {
     *     // ... the filter for the Users we want to count
     *   }
     * })
    **/
    count<T extends UsersCountArgs>(
      args?: Subset<T, UsersCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], UsersCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UsersAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends UsersAggregateArgs>(args: Subset<T, UsersAggregateArgs>): Prisma.PrismaPromise<GetUsersAggregateType<T>>

    /**
     * Group by Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UsersGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends UsersGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: UsersGroupByArgs['orderBy'] }
        : { orderBy?: UsersGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, UsersGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUsersGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Users model
   */
  readonly fields: UsersFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Users.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__UsersClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    LikeRestaurants<T extends Users$LikeRestaurantsArgs<ExtArgs> = {}>(args?: Subset<T, Users$LikeRestaurantsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$LikeRestaurantsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    Orders<T extends Users$OrdersArgs<ExtArgs> = {}>(args?: Subset<T, Users$OrdersArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OrdersPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    RateRestaurants<T extends Users$RateRestaurantsArgs<ExtArgs> = {}>(args?: Subset<T, Users$RateRestaurantsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RateRestaurantsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Users model
   */
  interface UsersFieldRefs {
    readonly id: FieldRef<"Users", 'Int'>
    readonly fullName: FieldRef<"Users", 'String'>
    readonly email: FieldRef<"Users", 'String'>
    readonly password: FieldRef<"Users", 'String'>
    readonly deletedBy: FieldRef<"Users", 'Int'>
    readonly isDeleted: FieldRef<"Users", 'Boolean'>
    readonly deletedAt: FieldRef<"Users", 'DateTime'>
    readonly createdAt: FieldRef<"Users", 'DateTime'>
    readonly updatedAt: FieldRef<"Users", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Users findUnique
   */
  export type UsersFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Users
     */
    select?: UsersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Users
     */
    omit?: UsersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsersInclude<ExtArgs> | null
    /**
     * Filter, which Users to fetch.
     */
    where: UsersWhereUniqueInput
  }

  /**
   * Users findUniqueOrThrow
   */
  export type UsersFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Users
     */
    select?: UsersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Users
     */
    omit?: UsersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsersInclude<ExtArgs> | null
    /**
     * Filter, which Users to fetch.
     */
    where: UsersWhereUniqueInput
  }

  /**
   * Users findFirst
   */
  export type UsersFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Users
     */
    select?: UsersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Users
     */
    omit?: UsersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsersInclude<ExtArgs> | null
    /**
     * Filter, which Users to fetch.
     */
    where?: UsersWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UsersOrderByWithRelationInput | UsersOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Users.
     */
    cursor?: UsersWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UsersScalarFieldEnum | UsersScalarFieldEnum[]
  }

  /**
   * Users findFirstOrThrow
   */
  export type UsersFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Users
     */
    select?: UsersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Users
     */
    omit?: UsersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsersInclude<ExtArgs> | null
    /**
     * Filter, which Users to fetch.
     */
    where?: UsersWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UsersOrderByWithRelationInput | UsersOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Users.
     */
    cursor?: UsersWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UsersScalarFieldEnum | UsersScalarFieldEnum[]
  }

  /**
   * Users findMany
   */
  export type UsersFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Users
     */
    select?: UsersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Users
     */
    omit?: UsersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsersInclude<ExtArgs> | null
    /**
     * Filter, which Users to fetch.
     */
    where?: UsersWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UsersOrderByWithRelationInput | UsersOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Users.
     */
    cursor?: UsersWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    distinct?: UsersScalarFieldEnum | UsersScalarFieldEnum[]
  }

  /**
   * Users create
   */
  export type UsersCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Users
     */
    select?: UsersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Users
     */
    omit?: UsersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsersInclude<ExtArgs> | null
    /**
     * The data needed to create a Users.
     */
    data?: XOR<UsersCreateInput, UsersUncheckedCreateInput>
  }

  /**
   * Users createMany
   */
  export type UsersCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Users.
     */
    data: UsersCreateManyInput | UsersCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Users update
   */
  export type UsersUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Users
     */
    select?: UsersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Users
     */
    omit?: UsersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsersInclude<ExtArgs> | null
    /**
     * The data needed to update a Users.
     */
    data: XOR<UsersUpdateInput, UsersUncheckedUpdateInput>
    /**
     * Choose, which Users to update.
     */
    where: UsersWhereUniqueInput
  }

  /**
   * Users updateMany
   */
  export type UsersUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Users.
     */
    data: XOR<UsersUpdateManyMutationInput, UsersUncheckedUpdateManyInput>
    /**
     * Filter which Users to update
     */
    where?: UsersWhereInput
    /**
     * Limit how many Users to update.
     */
    limit?: number
  }

  /**
   * Users upsert
   */
  export type UsersUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Users
     */
    select?: UsersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Users
     */
    omit?: UsersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsersInclude<ExtArgs> | null
    /**
     * The filter to search for the Users to update in case it exists.
     */
    where: UsersWhereUniqueInput
    /**
     * In case the Users found by the `where` argument doesn't exist, create a new Users with this data.
     */
    create: XOR<UsersCreateInput, UsersUncheckedCreateInput>
    /**
     * In case the Users was found with the provided `where` argument, update it with this data.
     */
    update: XOR<UsersUpdateInput, UsersUncheckedUpdateInput>
  }

  /**
   * Users delete
   */
  export type UsersDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Users
     */
    select?: UsersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Users
     */
    omit?: UsersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsersInclude<ExtArgs> | null
    /**
     * Filter which Users to delete.
     */
    where: UsersWhereUniqueInput
  }

  /**
   * Users deleteMany
   */
  export type UsersDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Users to delete
     */
    where?: UsersWhereInput
    /**
     * Limit how many Users to delete.
     */
    limit?: number
  }

  /**
   * Users.LikeRestaurants
   */
  export type Users$LikeRestaurantsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LikeRestaurants
     */
    select?: LikeRestaurantsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LikeRestaurants
     */
    omit?: LikeRestaurantsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LikeRestaurantsInclude<ExtArgs> | null
    where?: LikeRestaurantsWhereInput
    orderBy?: LikeRestaurantsOrderByWithRelationInput | LikeRestaurantsOrderByWithRelationInput[]
    cursor?: LikeRestaurantsWhereUniqueInput
    take?: number
    skip?: number
    distinct?: LikeRestaurantsScalarFieldEnum | LikeRestaurantsScalarFieldEnum[]
  }

  /**
   * Users.Orders
   */
  export type Users$OrdersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Orders
     */
    select?: OrdersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Orders
     */
    omit?: OrdersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrdersInclude<ExtArgs> | null
    where?: OrdersWhereInput
    orderBy?: OrdersOrderByWithRelationInput | OrdersOrderByWithRelationInput[]
    cursor?: OrdersWhereUniqueInput
    take?: number
    skip?: number
    distinct?: OrdersScalarFieldEnum | OrdersScalarFieldEnum[]
  }

  /**
   * Users.RateRestaurants
   */
  export type Users$RateRestaurantsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RateRestaurants
     */
    select?: RateRestaurantsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RateRestaurants
     */
    omit?: RateRestaurantsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RateRestaurantsInclude<ExtArgs> | null
    where?: RateRestaurantsWhereInput
    orderBy?: RateRestaurantsOrderByWithRelationInput | RateRestaurantsOrderByWithRelationInput[]
    cursor?: RateRestaurantsWhereUniqueInput
    take?: number
    skip?: number
    distinct?: RateRestaurantsScalarFieldEnum | RateRestaurantsScalarFieldEnum[]
  }

  /**
   * Users without action
   */
  export type UsersDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Users
     */
    select?: UsersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Users
     */
    omit?: UsersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsersInclude<ExtArgs> | null
  }


  /**
   * Model FoodTypes
   */

  export type AggregateFoodTypes = {
    _count: FoodTypesCountAggregateOutputType | null
    _avg: FoodTypesAvgAggregateOutputType | null
    _sum: FoodTypesSumAggregateOutputType | null
    _min: FoodTypesMinAggregateOutputType | null
    _max: FoodTypesMaxAggregateOutputType | null
  }

  export type FoodTypesAvgAggregateOutputType = {
    id: number | null
    deletedBy: number | null
  }

  export type FoodTypesSumAggregateOutputType = {
    id: number | null
    deletedBy: number | null
  }

  export type FoodTypesMinAggregateOutputType = {
    id: number | null
    typeName: string | null
    deletedBy: number | null
    isDeleted: boolean | null
    deletedAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type FoodTypesMaxAggregateOutputType = {
    id: number | null
    typeName: string | null
    deletedBy: number | null
    isDeleted: boolean | null
    deletedAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type FoodTypesCountAggregateOutputType = {
    id: number
    typeName: number
    deletedBy: number
    isDeleted: number
    deletedAt: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type FoodTypesAvgAggregateInputType = {
    id?: true
    deletedBy?: true
  }

  export type FoodTypesSumAggregateInputType = {
    id?: true
    deletedBy?: true
  }

  export type FoodTypesMinAggregateInputType = {
    id?: true
    typeName?: true
    deletedBy?: true
    isDeleted?: true
    deletedAt?: true
    createdAt?: true
    updatedAt?: true
  }

  export type FoodTypesMaxAggregateInputType = {
    id?: true
    typeName?: true
    deletedBy?: true
    isDeleted?: true
    deletedAt?: true
    createdAt?: true
    updatedAt?: true
  }

  export type FoodTypesCountAggregateInputType = {
    id?: true
    typeName?: true
    deletedBy?: true
    isDeleted?: true
    deletedAt?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type FoodTypesAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which FoodTypes to aggregate.
     */
    where?: FoodTypesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FoodTypes to fetch.
     */
    orderBy?: FoodTypesOrderByWithRelationInput | FoodTypesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: FoodTypesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FoodTypes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FoodTypes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned FoodTypes
    **/
    _count?: true | FoodTypesCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: FoodTypesAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: FoodTypesSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: FoodTypesMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: FoodTypesMaxAggregateInputType
  }

  export type GetFoodTypesAggregateType<T extends FoodTypesAggregateArgs> = {
        [P in keyof T & keyof AggregateFoodTypes]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateFoodTypes[P]>
      : GetScalarType<T[P], AggregateFoodTypes[P]>
  }




  export type FoodTypesGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: FoodTypesWhereInput
    orderBy?: FoodTypesOrderByWithAggregationInput | FoodTypesOrderByWithAggregationInput[]
    by: FoodTypesScalarFieldEnum[] | FoodTypesScalarFieldEnum
    having?: FoodTypesScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: FoodTypesCountAggregateInputType | true
    _avg?: FoodTypesAvgAggregateInputType
    _sum?: FoodTypesSumAggregateInputType
    _min?: FoodTypesMinAggregateInputType
    _max?: FoodTypesMaxAggregateInputType
  }

  export type FoodTypesGroupByOutputType = {
    id: number
    typeName: string | null
    deletedBy: number
    isDeleted: boolean
    deletedAt: Date
    createdAt: Date
    updatedAt: Date
    _count: FoodTypesCountAggregateOutputType | null
    _avg: FoodTypesAvgAggregateOutputType | null
    _sum: FoodTypesSumAggregateOutputType | null
    _min: FoodTypesMinAggregateOutputType | null
    _max: FoodTypesMaxAggregateOutputType | null
  }

  type GetFoodTypesGroupByPayload<T extends FoodTypesGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<FoodTypesGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof FoodTypesGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], FoodTypesGroupByOutputType[P]>
            : GetScalarType<T[P], FoodTypesGroupByOutputType[P]>
        }
      >
    >


  export type FoodTypesSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    typeName?: boolean
    deletedBy?: boolean
    isDeleted?: boolean
    deletedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    Foods?: boolean | FoodTypes$FoodsArgs<ExtArgs>
    _count?: boolean | FoodTypesCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["foodTypes"]>



  export type FoodTypesSelectScalar = {
    id?: boolean
    typeName?: boolean
    deletedBy?: boolean
    isDeleted?: boolean
    deletedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type FoodTypesOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "typeName" | "deletedBy" | "isDeleted" | "deletedAt" | "createdAt" | "updatedAt", ExtArgs["result"]["foodTypes"]>
  export type FoodTypesInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    Foods?: boolean | FoodTypes$FoodsArgs<ExtArgs>
    _count?: boolean | FoodTypesCountOutputTypeDefaultArgs<ExtArgs>
  }

  export type $FoodTypesPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "FoodTypes"
    objects: {
      Foods: Prisma.$FoodsPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      typeName: string | null
      deletedBy: number
      isDeleted: boolean
      deletedAt: Date
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["foodTypes"]>
    composites: {}
  }

  type FoodTypesGetPayload<S extends boolean | null | undefined | FoodTypesDefaultArgs> = $Result.GetResult<Prisma.$FoodTypesPayload, S>

  type FoodTypesCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<FoodTypesFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: FoodTypesCountAggregateInputType | true
    }

  export interface FoodTypesDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['FoodTypes'], meta: { name: 'FoodTypes' } }
    /**
     * Find zero or one FoodTypes that matches the filter.
     * @param {FoodTypesFindUniqueArgs} args - Arguments to find a FoodTypes
     * @example
     * // Get one FoodTypes
     * const foodTypes = await prisma.foodTypes.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends FoodTypesFindUniqueArgs>(args: SelectSubset<T, FoodTypesFindUniqueArgs<ExtArgs>>): Prisma__FoodTypesClient<$Result.GetResult<Prisma.$FoodTypesPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one FoodTypes that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {FoodTypesFindUniqueOrThrowArgs} args - Arguments to find a FoodTypes
     * @example
     * // Get one FoodTypes
     * const foodTypes = await prisma.foodTypes.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends FoodTypesFindUniqueOrThrowArgs>(args: SelectSubset<T, FoodTypesFindUniqueOrThrowArgs<ExtArgs>>): Prisma__FoodTypesClient<$Result.GetResult<Prisma.$FoodTypesPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first FoodTypes that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FoodTypesFindFirstArgs} args - Arguments to find a FoodTypes
     * @example
     * // Get one FoodTypes
     * const foodTypes = await prisma.foodTypes.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends FoodTypesFindFirstArgs>(args?: SelectSubset<T, FoodTypesFindFirstArgs<ExtArgs>>): Prisma__FoodTypesClient<$Result.GetResult<Prisma.$FoodTypesPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first FoodTypes that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FoodTypesFindFirstOrThrowArgs} args - Arguments to find a FoodTypes
     * @example
     * // Get one FoodTypes
     * const foodTypes = await prisma.foodTypes.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends FoodTypesFindFirstOrThrowArgs>(args?: SelectSubset<T, FoodTypesFindFirstOrThrowArgs<ExtArgs>>): Prisma__FoodTypesClient<$Result.GetResult<Prisma.$FoodTypesPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more FoodTypes that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FoodTypesFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all FoodTypes
     * const foodTypes = await prisma.foodTypes.findMany()
     * 
     * // Get first 10 FoodTypes
     * const foodTypes = await prisma.foodTypes.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const foodTypesWithIdOnly = await prisma.foodTypes.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends FoodTypesFindManyArgs>(args?: SelectSubset<T, FoodTypesFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FoodTypesPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a FoodTypes.
     * @param {FoodTypesCreateArgs} args - Arguments to create a FoodTypes.
     * @example
     * // Create one FoodTypes
     * const FoodTypes = await prisma.foodTypes.create({
     *   data: {
     *     // ... data to create a FoodTypes
     *   }
     * })
     * 
     */
    create<T extends FoodTypesCreateArgs>(args: SelectSubset<T, FoodTypesCreateArgs<ExtArgs>>): Prisma__FoodTypesClient<$Result.GetResult<Prisma.$FoodTypesPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many FoodTypes.
     * @param {FoodTypesCreateManyArgs} args - Arguments to create many FoodTypes.
     * @example
     * // Create many FoodTypes
     * const foodTypes = await prisma.foodTypes.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends FoodTypesCreateManyArgs>(args?: SelectSubset<T, FoodTypesCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a FoodTypes.
     * @param {FoodTypesDeleteArgs} args - Arguments to delete one FoodTypes.
     * @example
     * // Delete one FoodTypes
     * const FoodTypes = await prisma.foodTypes.delete({
     *   where: {
     *     // ... filter to delete one FoodTypes
     *   }
     * })
     * 
     */
    delete<T extends FoodTypesDeleteArgs>(args: SelectSubset<T, FoodTypesDeleteArgs<ExtArgs>>): Prisma__FoodTypesClient<$Result.GetResult<Prisma.$FoodTypesPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one FoodTypes.
     * @param {FoodTypesUpdateArgs} args - Arguments to update one FoodTypes.
     * @example
     * // Update one FoodTypes
     * const foodTypes = await prisma.foodTypes.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends FoodTypesUpdateArgs>(args: SelectSubset<T, FoodTypesUpdateArgs<ExtArgs>>): Prisma__FoodTypesClient<$Result.GetResult<Prisma.$FoodTypesPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more FoodTypes.
     * @param {FoodTypesDeleteManyArgs} args - Arguments to filter FoodTypes to delete.
     * @example
     * // Delete a few FoodTypes
     * const { count } = await prisma.foodTypes.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends FoodTypesDeleteManyArgs>(args?: SelectSubset<T, FoodTypesDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more FoodTypes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FoodTypesUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many FoodTypes
     * const foodTypes = await prisma.foodTypes.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends FoodTypesUpdateManyArgs>(args: SelectSubset<T, FoodTypesUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one FoodTypes.
     * @param {FoodTypesUpsertArgs} args - Arguments to update or create a FoodTypes.
     * @example
     * // Update or create a FoodTypes
     * const foodTypes = await prisma.foodTypes.upsert({
     *   create: {
     *     // ... data to create a FoodTypes
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the FoodTypes we want to update
     *   }
     * })
     */
    upsert<T extends FoodTypesUpsertArgs>(args: SelectSubset<T, FoodTypesUpsertArgs<ExtArgs>>): Prisma__FoodTypesClient<$Result.GetResult<Prisma.$FoodTypesPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of FoodTypes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FoodTypesCountArgs} args - Arguments to filter FoodTypes to count.
     * @example
     * // Count the number of FoodTypes
     * const count = await prisma.foodTypes.count({
     *   where: {
     *     // ... the filter for the FoodTypes we want to count
     *   }
     * })
    **/
    count<T extends FoodTypesCountArgs>(
      args?: Subset<T, FoodTypesCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], FoodTypesCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a FoodTypes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FoodTypesAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends FoodTypesAggregateArgs>(args: Subset<T, FoodTypesAggregateArgs>): Prisma.PrismaPromise<GetFoodTypesAggregateType<T>>

    /**
     * Group by FoodTypes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FoodTypesGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends FoodTypesGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: FoodTypesGroupByArgs['orderBy'] }
        : { orderBy?: FoodTypesGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, FoodTypesGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetFoodTypesGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the FoodTypes model
   */
  readonly fields: FoodTypesFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for FoodTypes.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__FoodTypesClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    Foods<T extends FoodTypes$FoodsArgs<ExtArgs> = {}>(args?: Subset<T, FoodTypes$FoodsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FoodsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the FoodTypes model
   */
  interface FoodTypesFieldRefs {
    readonly id: FieldRef<"FoodTypes", 'Int'>
    readonly typeName: FieldRef<"FoodTypes", 'String'>
    readonly deletedBy: FieldRef<"FoodTypes", 'Int'>
    readonly isDeleted: FieldRef<"FoodTypes", 'Boolean'>
    readonly deletedAt: FieldRef<"FoodTypes", 'DateTime'>
    readonly createdAt: FieldRef<"FoodTypes", 'DateTime'>
    readonly updatedAt: FieldRef<"FoodTypes", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * FoodTypes findUnique
   */
  export type FoodTypesFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FoodTypes
     */
    select?: FoodTypesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FoodTypes
     */
    omit?: FoodTypesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FoodTypesInclude<ExtArgs> | null
    /**
     * Filter, which FoodTypes to fetch.
     */
    where: FoodTypesWhereUniqueInput
  }

  /**
   * FoodTypes findUniqueOrThrow
   */
  export type FoodTypesFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FoodTypes
     */
    select?: FoodTypesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FoodTypes
     */
    omit?: FoodTypesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FoodTypesInclude<ExtArgs> | null
    /**
     * Filter, which FoodTypes to fetch.
     */
    where: FoodTypesWhereUniqueInput
  }

  /**
   * FoodTypes findFirst
   */
  export type FoodTypesFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FoodTypes
     */
    select?: FoodTypesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FoodTypes
     */
    omit?: FoodTypesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FoodTypesInclude<ExtArgs> | null
    /**
     * Filter, which FoodTypes to fetch.
     */
    where?: FoodTypesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FoodTypes to fetch.
     */
    orderBy?: FoodTypesOrderByWithRelationInput | FoodTypesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for FoodTypes.
     */
    cursor?: FoodTypesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FoodTypes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FoodTypes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of FoodTypes.
     */
    distinct?: FoodTypesScalarFieldEnum | FoodTypesScalarFieldEnum[]
  }

  /**
   * FoodTypes findFirstOrThrow
   */
  export type FoodTypesFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FoodTypes
     */
    select?: FoodTypesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FoodTypes
     */
    omit?: FoodTypesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FoodTypesInclude<ExtArgs> | null
    /**
     * Filter, which FoodTypes to fetch.
     */
    where?: FoodTypesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FoodTypes to fetch.
     */
    orderBy?: FoodTypesOrderByWithRelationInput | FoodTypesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for FoodTypes.
     */
    cursor?: FoodTypesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FoodTypes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FoodTypes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of FoodTypes.
     */
    distinct?: FoodTypesScalarFieldEnum | FoodTypesScalarFieldEnum[]
  }

  /**
   * FoodTypes findMany
   */
  export type FoodTypesFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FoodTypes
     */
    select?: FoodTypesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FoodTypes
     */
    omit?: FoodTypesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FoodTypesInclude<ExtArgs> | null
    /**
     * Filter, which FoodTypes to fetch.
     */
    where?: FoodTypesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FoodTypes to fetch.
     */
    orderBy?: FoodTypesOrderByWithRelationInput | FoodTypesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing FoodTypes.
     */
    cursor?: FoodTypesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FoodTypes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FoodTypes.
     */
    skip?: number
    distinct?: FoodTypesScalarFieldEnum | FoodTypesScalarFieldEnum[]
  }

  /**
   * FoodTypes create
   */
  export type FoodTypesCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FoodTypes
     */
    select?: FoodTypesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FoodTypes
     */
    omit?: FoodTypesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FoodTypesInclude<ExtArgs> | null
    /**
     * The data needed to create a FoodTypes.
     */
    data?: XOR<FoodTypesCreateInput, FoodTypesUncheckedCreateInput>
  }

  /**
   * FoodTypes createMany
   */
  export type FoodTypesCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many FoodTypes.
     */
    data: FoodTypesCreateManyInput | FoodTypesCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * FoodTypes update
   */
  export type FoodTypesUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FoodTypes
     */
    select?: FoodTypesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FoodTypes
     */
    omit?: FoodTypesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FoodTypesInclude<ExtArgs> | null
    /**
     * The data needed to update a FoodTypes.
     */
    data: XOR<FoodTypesUpdateInput, FoodTypesUncheckedUpdateInput>
    /**
     * Choose, which FoodTypes to update.
     */
    where: FoodTypesWhereUniqueInput
  }

  /**
   * FoodTypes updateMany
   */
  export type FoodTypesUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update FoodTypes.
     */
    data: XOR<FoodTypesUpdateManyMutationInput, FoodTypesUncheckedUpdateManyInput>
    /**
     * Filter which FoodTypes to update
     */
    where?: FoodTypesWhereInput
    /**
     * Limit how many FoodTypes to update.
     */
    limit?: number
  }

  /**
   * FoodTypes upsert
   */
  export type FoodTypesUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FoodTypes
     */
    select?: FoodTypesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FoodTypes
     */
    omit?: FoodTypesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FoodTypesInclude<ExtArgs> | null
    /**
     * The filter to search for the FoodTypes to update in case it exists.
     */
    where: FoodTypesWhereUniqueInput
    /**
     * In case the FoodTypes found by the `where` argument doesn't exist, create a new FoodTypes with this data.
     */
    create: XOR<FoodTypesCreateInput, FoodTypesUncheckedCreateInput>
    /**
     * In case the FoodTypes was found with the provided `where` argument, update it with this data.
     */
    update: XOR<FoodTypesUpdateInput, FoodTypesUncheckedUpdateInput>
  }

  /**
   * FoodTypes delete
   */
  export type FoodTypesDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FoodTypes
     */
    select?: FoodTypesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FoodTypes
     */
    omit?: FoodTypesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FoodTypesInclude<ExtArgs> | null
    /**
     * Filter which FoodTypes to delete.
     */
    where: FoodTypesWhereUniqueInput
  }

  /**
   * FoodTypes deleteMany
   */
  export type FoodTypesDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which FoodTypes to delete
     */
    where?: FoodTypesWhereInput
    /**
     * Limit how many FoodTypes to delete.
     */
    limit?: number
  }

  /**
   * FoodTypes.Foods
   */
  export type FoodTypes$FoodsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Foods
     */
    select?: FoodsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Foods
     */
    omit?: FoodsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FoodsInclude<ExtArgs> | null
    where?: FoodsWhereInput
    orderBy?: FoodsOrderByWithRelationInput | FoodsOrderByWithRelationInput[]
    cursor?: FoodsWhereUniqueInput
    take?: number
    skip?: number
    distinct?: FoodsScalarFieldEnum | FoodsScalarFieldEnum[]
  }

  /**
   * FoodTypes without action
   */
  export type FoodTypesDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FoodTypes
     */
    select?: FoodTypesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FoodTypes
     */
    omit?: FoodTypesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FoodTypesInclude<ExtArgs> | null
  }


  /**
   * Model Foods
   */

  export type AggregateFoods = {
    _count: FoodsCountAggregateOutputType | null
    _avg: FoodsAvgAggregateOutputType | null
    _sum: FoodsSumAggregateOutputType | null
    _min: FoodsMinAggregateOutputType | null
    _max: FoodsMaxAggregateOutputType | null
  }

  export type FoodsAvgAggregateOutputType = {
    id: number | null
    price: number | null
    typeId: number | null
    deletedBy: number | null
  }

  export type FoodsSumAggregateOutputType = {
    id: number | null
    price: number | null
    typeId: number | null
    deletedBy: number | null
  }

  export type FoodsMinAggregateOutputType = {
    id: number | null
    foodName: string | null
    image: string | null
    price: number | null
    description: string | null
    typeId: number | null
    deletedBy: number | null
    isDeleted: boolean | null
    deletedAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type FoodsMaxAggregateOutputType = {
    id: number | null
    foodName: string | null
    image: string | null
    price: number | null
    description: string | null
    typeId: number | null
    deletedBy: number | null
    isDeleted: boolean | null
    deletedAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type FoodsCountAggregateOutputType = {
    id: number
    foodName: number
    image: number
    price: number
    description: number
    typeId: number
    deletedBy: number
    isDeleted: number
    deletedAt: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type FoodsAvgAggregateInputType = {
    id?: true
    price?: true
    typeId?: true
    deletedBy?: true
  }

  export type FoodsSumAggregateInputType = {
    id?: true
    price?: true
    typeId?: true
    deletedBy?: true
  }

  export type FoodsMinAggregateInputType = {
    id?: true
    foodName?: true
    image?: true
    price?: true
    description?: true
    typeId?: true
    deletedBy?: true
    isDeleted?: true
    deletedAt?: true
    createdAt?: true
    updatedAt?: true
  }

  export type FoodsMaxAggregateInputType = {
    id?: true
    foodName?: true
    image?: true
    price?: true
    description?: true
    typeId?: true
    deletedBy?: true
    isDeleted?: true
    deletedAt?: true
    createdAt?: true
    updatedAt?: true
  }

  export type FoodsCountAggregateInputType = {
    id?: true
    foodName?: true
    image?: true
    price?: true
    description?: true
    typeId?: true
    deletedBy?: true
    isDeleted?: true
    deletedAt?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type FoodsAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Foods to aggregate.
     */
    where?: FoodsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Foods to fetch.
     */
    orderBy?: FoodsOrderByWithRelationInput | FoodsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: FoodsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Foods from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Foods.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Foods
    **/
    _count?: true | FoodsCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: FoodsAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: FoodsSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: FoodsMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: FoodsMaxAggregateInputType
  }

  export type GetFoodsAggregateType<T extends FoodsAggregateArgs> = {
        [P in keyof T & keyof AggregateFoods]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateFoods[P]>
      : GetScalarType<T[P], AggregateFoods[P]>
  }




  export type FoodsGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: FoodsWhereInput
    orderBy?: FoodsOrderByWithAggregationInput | FoodsOrderByWithAggregationInput[]
    by: FoodsScalarFieldEnum[] | FoodsScalarFieldEnum
    having?: FoodsScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: FoodsCountAggregateInputType | true
    _avg?: FoodsAvgAggregateInputType
    _sum?: FoodsSumAggregateInputType
    _min?: FoodsMinAggregateInputType
    _max?: FoodsMaxAggregateInputType
  }

  export type FoodsGroupByOutputType = {
    id: number
    foodName: string | null
    image: string | null
    price: number | null
    description: string | null
    typeId: number | null
    deletedBy: number
    isDeleted: boolean
    deletedAt: Date
    createdAt: Date
    updatedAt: Date
    _count: FoodsCountAggregateOutputType | null
    _avg: FoodsAvgAggregateOutputType | null
    _sum: FoodsSumAggregateOutputType | null
    _min: FoodsMinAggregateOutputType | null
    _max: FoodsMaxAggregateOutputType | null
  }

  type GetFoodsGroupByPayload<T extends FoodsGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<FoodsGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof FoodsGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], FoodsGroupByOutputType[P]>
            : GetScalarType<T[P], FoodsGroupByOutputType[P]>
        }
      >
    >


  export type FoodsSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    foodName?: boolean
    image?: boolean
    price?: boolean
    description?: boolean
    typeId?: boolean
    deletedBy?: boolean
    isDeleted?: boolean
    deletedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    FoodTypes?: boolean | Foods$FoodTypesArgs<ExtArgs>
    Orders?: boolean | Foods$OrdersArgs<ExtArgs>
    SubFoods?: boolean | Foods$SubFoodsArgs<ExtArgs>
    _count?: boolean | FoodsCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["foods"]>



  export type FoodsSelectScalar = {
    id?: boolean
    foodName?: boolean
    image?: boolean
    price?: boolean
    description?: boolean
    typeId?: boolean
    deletedBy?: boolean
    isDeleted?: boolean
    deletedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type FoodsOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "foodName" | "image" | "price" | "description" | "typeId" | "deletedBy" | "isDeleted" | "deletedAt" | "createdAt" | "updatedAt", ExtArgs["result"]["foods"]>
  export type FoodsInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    FoodTypes?: boolean | Foods$FoodTypesArgs<ExtArgs>
    Orders?: boolean | Foods$OrdersArgs<ExtArgs>
    SubFoods?: boolean | Foods$SubFoodsArgs<ExtArgs>
    _count?: boolean | FoodsCountOutputTypeDefaultArgs<ExtArgs>
  }

  export type $FoodsPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Foods"
    objects: {
      FoodTypes: Prisma.$FoodTypesPayload<ExtArgs> | null
      Orders: Prisma.$OrdersPayload<ExtArgs>[]
      SubFoods: Prisma.$SubFoodsPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      foodName: string | null
      image: string | null
      price: number | null
      description: string | null
      typeId: number | null
      deletedBy: number
      isDeleted: boolean
      deletedAt: Date
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["foods"]>
    composites: {}
  }

  type FoodsGetPayload<S extends boolean | null | undefined | FoodsDefaultArgs> = $Result.GetResult<Prisma.$FoodsPayload, S>

  type FoodsCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<FoodsFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: FoodsCountAggregateInputType | true
    }

  export interface FoodsDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Foods'], meta: { name: 'Foods' } }
    /**
     * Find zero or one Foods that matches the filter.
     * @param {FoodsFindUniqueArgs} args - Arguments to find a Foods
     * @example
     * // Get one Foods
     * const foods = await prisma.foods.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends FoodsFindUniqueArgs>(args: SelectSubset<T, FoodsFindUniqueArgs<ExtArgs>>): Prisma__FoodsClient<$Result.GetResult<Prisma.$FoodsPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Foods that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {FoodsFindUniqueOrThrowArgs} args - Arguments to find a Foods
     * @example
     * // Get one Foods
     * const foods = await prisma.foods.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends FoodsFindUniqueOrThrowArgs>(args: SelectSubset<T, FoodsFindUniqueOrThrowArgs<ExtArgs>>): Prisma__FoodsClient<$Result.GetResult<Prisma.$FoodsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Foods that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FoodsFindFirstArgs} args - Arguments to find a Foods
     * @example
     * // Get one Foods
     * const foods = await prisma.foods.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends FoodsFindFirstArgs>(args?: SelectSubset<T, FoodsFindFirstArgs<ExtArgs>>): Prisma__FoodsClient<$Result.GetResult<Prisma.$FoodsPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Foods that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FoodsFindFirstOrThrowArgs} args - Arguments to find a Foods
     * @example
     * // Get one Foods
     * const foods = await prisma.foods.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends FoodsFindFirstOrThrowArgs>(args?: SelectSubset<T, FoodsFindFirstOrThrowArgs<ExtArgs>>): Prisma__FoodsClient<$Result.GetResult<Prisma.$FoodsPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Foods that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FoodsFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Foods
     * const foods = await prisma.foods.findMany()
     * 
     * // Get first 10 Foods
     * const foods = await prisma.foods.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const foodsWithIdOnly = await prisma.foods.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends FoodsFindManyArgs>(args?: SelectSubset<T, FoodsFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FoodsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Foods.
     * @param {FoodsCreateArgs} args - Arguments to create a Foods.
     * @example
     * // Create one Foods
     * const Foods = await prisma.foods.create({
     *   data: {
     *     // ... data to create a Foods
     *   }
     * })
     * 
     */
    create<T extends FoodsCreateArgs>(args: SelectSubset<T, FoodsCreateArgs<ExtArgs>>): Prisma__FoodsClient<$Result.GetResult<Prisma.$FoodsPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Foods.
     * @param {FoodsCreateManyArgs} args - Arguments to create many Foods.
     * @example
     * // Create many Foods
     * const foods = await prisma.foods.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends FoodsCreateManyArgs>(args?: SelectSubset<T, FoodsCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Foods.
     * @param {FoodsDeleteArgs} args - Arguments to delete one Foods.
     * @example
     * // Delete one Foods
     * const Foods = await prisma.foods.delete({
     *   where: {
     *     // ... filter to delete one Foods
     *   }
     * })
     * 
     */
    delete<T extends FoodsDeleteArgs>(args: SelectSubset<T, FoodsDeleteArgs<ExtArgs>>): Prisma__FoodsClient<$Result.GetResult<Prisma.$FoodsPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Foods.
     * @param {FoodsUpdateArgs} args - Arguments to update one Foods.
     * @example
     * // Update one Foods
     * const foods = await prisma.foods.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends FoodsUpdateArgs>(args: SelectSubset<T, FoodsUpdateArgs<ExtArgs>>): Prisma__FoodsClient<$Result.GetResult<Prisma.$FoodsPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Foods.
     * @param {FoodsDeleteManyArgs} args - Arguments to filter Foods to delete.
     * @example
     * // Delete a few Foods
     * const { count } = await prisma.foods.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends FoodsDeleteManyArgs>(args?: SelectSubset<T, FoodsDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Foods.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FoodsUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Foods
     * const foods = await prisma.foods.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends FoodsUpdateManyArgs>(args: SelectSubset<T, FoodsUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Foods.
     * @param {FoodsUpsertArgs} args - Arguments to update or create a Foods.
     * @example
     * // Update or create a Foods
     * const foods = await prisma.foods.upsert({
     *   create: {
     *     // ... data to create a Foods
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Foods we want to update
     *   }
     * })
     */
    upsert<T extends FoodsUpsertArgs>(args: SelectSubset<T, FoodsUpsertArgs<ExtArgs>>): Prisma__FoodsClient<$Result.GetResult<Prisma.$FoodsPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Foods.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FoodsCountArgs} args - Arguments to filter Foods to count.
     * @example
     * // Count the number of Foods
     * const count = await prisma.foods.count({
     *   where: {
     *     // ... the filter for the Foods we want to count
     *   }
     * })
    **/
    count<T extends FoodsCountArgs>(
      args?: Subset<T, FoodsCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], FoodsCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Foods.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FoodsAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends FoodsAggregateArgs>(args: Subset<T, FoodsAggregateArgs>): Prisma.PrismaPromise<GetFoodsAggregateType<T>>

    /**
     * Group by Foods.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FoodsGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends FoodsGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: FoodsGroupByArgs['orderBy'] }
        : { orderBy?: FoodsGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, FoodsGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetFoodsGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Foods model
   */
  readonly fields: FoodsFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Foods.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__FoodsClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    FoodTypes<T extends Foods$FoodTypesArgs<ExtArgs> = {}>(args?: Subset<T, Foods$FoodTypesArgs<ExtArgs>>): Prisma__FoodTypesClient<$Result.GetResult<Prisma.$FoodTypesPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    Orders<T extends Foods$OrdersArgs<ExtArgs> = {}>(args?: Subset<T, Foods$OrdersArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OrdersPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    SubFoods<T extends Foods$SubFoodsArgs<ExtArgs> = {}>(args?: Subset<T, Foods$SubFoodsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SubFoodsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Foods model
   */
  interface FoodsFieldRefs {
    readonly id: FieldRef<"Foods", 'Int'>
    readonly foodName: FieldRef<"Foods", 'String'>
    readonly image: FieldRef<"Foods", 'String'>
    readonly price: FieldRef<"Foods", 'Float'>
    readonly description: FieldRef<"Foods", 'String'>
    readonly typeId: FieldRef<"Foods", 'Int'>
    readonly deletedBy: FieldRef<"Foods", 'Int'>
    readonly isDeleted: FieldRef<"Foods", 'Boolean'>
    readonly deletedAt: FieldRef<"Foods", 'DateTime'>
    readonly createdAt: FieldRef<"Foods", 'DateTime'>
    readonly updatedAt: FieldRef<"Foods", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Foods findUnique
   */
  export type FoodsFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Foods
     */
    select?: FoodsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Foods
     */
    omit?: FoodsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FoodsInclude<ExtArgs> | null
    /**
     * Filter, which Foods to fetch.
     */
    where: FoodsWhereUniqueInput
  }

  /**
   * Foods findUniqueOrThrow
   */
  export type FoodsFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Foods
     */
    select?: FoodsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Foods
     */
    omit?: FoodsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FoodsInclude<ExtArgs> | null
    /**
     * Filter, which Foods to fetch.
     */
    where: FoodsWhereUniqueInput
  }

  /**
   * Foods findFirst
   */
  export type FoodsFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Foods
     */
    select?: FoodsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Foods
     */
    omit?: FoodsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FoodsInclude<ExtArgs> | null
    /**
     * Filter, which Foods to fetch.
     */
    where?: FoodsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Foods to fetch.
     */
    orderBy?: FoodsOrderByWithRelationInput | FoodsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Foods.
     */
    cursor?: FoodsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Foods from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Foods.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Foods.
     */
    distinct?: FoodsScalarFieldEnum | FoodsScalarFieldEnum[]
  }

  /**
   * Foods findFirstOrThrow
   */
  export type FoodsFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Foods
     */
    select?: FoodsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Foods
     */
    omit?: FoodsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FoodsInclude<ExtArgs> | null
    /**
     * Filter, which Foods to fetch.
     */
    where?: FoodsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Foods to fetch.
     */
    orderBy?: FoodsOrderByWithRelationInput | FoodsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Foods.
     */
    cursor?: FoodsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Foods from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Foods.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Foods.
     */
    distinct?: FoodsScalarFieldEnum | FoodsScalarFieldEnum[]
  }

  /**
   * Foods findMany
   */
  export type FoodsFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Foods
     */
    select?: FoodsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Foods
     */
    omit?: FoodsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FoodsInclude<ExtArgs> | null
    /**
     * Filter, which Foods to fetch.
     */
    where?: FoodsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Foods to fetch.
     */
    orderBy?: FoodsOrderByWithRelationInput | FoodsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Foods.
     */
    cursor?: FoodsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Foods from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Foods.
     */
    skip?: number
    distinct?: FoodsScalarFieldEnum | FoodsScalarFieldEnum[]
  }

  /**
   * Foods create
   */
  export type FoodsCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Foods
     */
    select?: FoodsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Foods
     */
    omit?: FoodsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FoodsInclude<ExtArgs> | null
    /**
     * The data needed to create a Foods.
     */
    data?: XOR<FoodsCreateInput, FoodsUncheckedCreateInput>
  }

  /**
   * Foods createMany
   */
  export type FoodsCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Foods.
     */
    data: FoodsCreateManyInput | FoodsCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Foods update
   */
  export type FoodsUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Foods
     */
    select?: FoodsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Foods
     */
    omit?: FoodsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FoodsInclude<ExtArgs> | null
    /**
     * The data needed to update a Foods.
     */
    data: XOR<FoodsUpdateInput, FoodsUncheckedUpdateInput>
    /**
     * Choose, which Foods to update.
     */
    where: FoodsWhereUniqueInput
  }

  /**
   * Foods updateMany
   */
  export type FoodsUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Foods.
     */
    data: XOR<FoodsUpdateManyMutationInput, FoodsUncheckedUpdateManyInput>
    /**
     * Filter which Foods to update
     */
    where?: FoodsWhereInput
    /**
     * Limit how many Foods to update.
     */
    limit?: number
  }

  /**
   * Foods upsert
   */
  export type FoodsUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Foods
     */
    select?: FoodsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Foods
     */
    omit?: FoodsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FoodsInclude<ExtArgs> | null
    /**
     * The filter to search for the Foods to update in case it exists.
     */
    where: FoodsWhereUniqueInput
    /**
     * In case the Foods found by the `where` argument doesn't exist, create a new Foods with this data.
     */
    create: XOR<FoodsCreateInput, FoodsUncheckedCreateInput>
    /**
     * In case the Foods was found with the provided `where` argument, update it with this data.
     */
    update: XOR<FoodsUpdateInput, FoodsUncheckedUpdateInput>
  }

  /**
   * Foods delete
   */
  export type FoodsDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Foods
     */
    select?: FoodsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Foods
     */
    omit?: FoodsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FoodsInclude<ExtArgs> | null
    /**
     * Filter which Foods to delete.
     */
    where: FoodsWhereUniqueInput
  }

  /**
   * Foods deleteMany
   */
  export type FoodsDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Foods to delete
     */
    where?: FoodsWhereInput
    /**
     * Limit how many Foods to delete.
     */
    limit?: number
  }

  /**
   * Foods.FoodTypes
   */
  export type Foods$FoodTypesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FoodTypes
     */
    select?: FoodTypesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FoodTypes
     */
    omit?: FoodTypesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FoodTypesInclude<ExtArgs> | null
    where?: FoodTypesWhereInput
  }

  /**
   * Foods.Orders
   */
  export type Foods$OrdersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Orders
     */
    select?: OrdersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Orders
     */
    omit?: OrdersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrdersInclude<ExtArgs> | null
    where?: OrdersWhereInput
    orderBy?: OrdersOrderByWithRelationInput | OrdersOrderByWithRelationInput[]
    cursor?: OrdersWhereUniqueInput
    take?: number
    skip?: number
    distinct?: OrdersScalarFieldEnum | OrdersScalarFieldEnum[]
  }

  /**
   * Foods.SubFoods
   */
  export type Foods$SubFoodsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SubFoods
     */
    select?: SubFoodsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SubFoods
     */
    omit?: SubFoodsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SubFoodsInclude<ExtArgs> | null
    where?: SubFoodsWhereInput
    orderBy?: SubFoodsOrderByWithRelationInput | SubFoodsOrderByWithRelationInput[]
    cursor?: SubFoodsWhereUniqueInput
    take?: number
    skip?: number
    distinct?: SubFoodsScalarFieldEnum | SubFoodsScalarFieldEnum[]
  }

  /**
   * Foods without action
   */
  export type FoodsDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Foods
     */
    select?: FoodsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Foods
     */
    omit?: FoodsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FoodsInclude<ExtArgs> | null
  }


  /**
   * Model LikeRestaurants
   */

  export type AggregateLikeRestaurants = {
    _count: LikeRestaurantsCountAggregateOutputType | null
    _avg: LikeRestaurantsAvgAggregateOutputType | null
    _sum: LikeRestaurantsSumAggregateOutputType | null
    _min: LikeRestaurantsMinAggregateOutputType | null
    _max: LikeRestaurantsMaxAggregateOutputType | null
  }

  export type LikeRestaurantsAvgAggregateOutputType = {
    userId: number | null
    resId: number | null
  }

  export type LikeRestaurantsSumAggregateOutputType = {
    userId: number | null
    resId: number | null
  }

  export type LikeRestaurantsMinAggregateOutputType = {
    userId: number | null
    resId: number | null
    dateLike: Date | null
  }

  export type LikeRestaurantsMaxAggregateOutputType = {
    userId: number | null
    resId: number | null
    dateLike: Date | null
  }

  export type LikeRestaurantsCountAggregateOutputType = {
    userId: number
    resId: number
    dateLike: number
    _all: number
  }


  export type LikeRestaurantsAvgAggregateInputType = {
    userId?: true
    resId?: true
  }

  export type LikeRestaurantsSumAggregateInputType = {
    userId?: true
    resId?: true
  }

  export type LikeRestaurantsMinAggregateInputType = {
    userId?: true
    resId?: true
    dateLike?: true
  }

  export type LikeRestaurantsMaxAggregateInputType = {
    userId?: true
    resId?: true
    dateLike?: true
  }

  export type LikeRestaurantsCountAggregateInputType = {
    userId?: true
    resId?: true
    dateLike?: true
    _all?: true
  }

  export type LikeRestaurantsAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which LikeRestaurants to aggregate.
     */
    where?: LikeRestaurantsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of LikeRestaurants to fetch.
     */
    orderBy?: LikeRestaurantsOrderByWithRelationInput | LikeRestaurantsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: LikeRestaurantsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` LikeRestaurants from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` LikeRestaurants.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned LikeRestaurants
    **/
    _count?: true | LikeRestaurantsCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: LikeRestaurantsAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: LikeRestaurantsSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: LikeRestaurantsMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: LikeRestaurantsMaxAggregateInputType
  }

  export type GetLikeRestaurantsAggregateType<T extends LikeRestaurantsAggregateArgs> = {
        [P in keyof T & keyof AggregateLikeRestaurants]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateLikeRestaurants[P]>
      : GetScalarType<T[P], AggregateLikeRestaurants[P]>
  }




  export type LikeRestaurantsGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: LikeRestaurantsWhereInput
    orderBy?: LikeRestaurantsOrderByWithAggregationInput | LikeRestaurantsOrderByWithAggregationInput[]
    by: LikeRestaurantsScalarFieldEnum[] | LikeRestaurantsScalarFieldEnum
    having?: LikeRestaurantsScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: LikeRestaurantsCountAggregateInputType | true
    _avg?: LikeRestaurantsAvgAggregateInputType
    _sum?: LikeRestaurantsSumAggregateInputType
    _min?: LikeRestaurantsMinAggregateInputType
    _max?: LikeRestaurantsMaxAggregateInputType
  }

  export type LikeRestaurantsGroupByOutputType = {
    userId: number
    resId: number
    dateLike: Date | null
    _count: LikeRestaurantsCountAggregateOutputType | null
    _avg: LikeRestaurantsAvgAggregateOutputType | null
    _sum: LikeRestaurantsSumAggregateOutputType | null
    _min: LikeRestaurantsMinAggregateOutputType | null
    _max: LikeRestaurantsMaxAggregateOutputType | null
  }

  type GetLikeRestaurantsGroupByPayload<T extends LikeRestaurantsGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<LikeRestaurantsGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof LikeRestaurantsGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], LikeRestaurantsGroupByOutputType[P]>
            : GetScalarType<T[P], LikeRestaurantsGroupByOutputType[P]>
        }
      >
    >


  export type LikeRestaurantsSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    userId?: boolean
    resId?: boolean
    dateLike?: boolean
    Users?: boolean | UsersDefaultArgs<ExtArgs>
    Restaurants?: boolean | RestaurantsDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["likeRestaurants"]>



  export type LikeRestaurantsSelectScalar = {
    userId?: boolean
    resId?: boolean
    dateLike?: boolean
  }

  export type LikeRestaurantsOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"userId" | "resId" | "dateLike", ExtArgs["result"]["likeRestaurants"]>
  export type LikeRestaurantsInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    Users?: boolean | UsersDefaultArgs<ExtArgs>
    Restaurants?: boolean | RestaurantsDefaultArgs<ExtArgs>
  }

  export type $LikeRestaurantsPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "LikeRestaurants"
    objects: {
      Users: Prisma.$UsersPayload<ExtArgs>
      Restaurants: Prisma.$RestaurantsPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      userId: number
      resId: number
      dateLike: Date | null
    }, ExtArgs["result"]["likeRestaurants"]>
    composites: {}
  }

  type LikeRestaurantsGetPayload<S extends boolean | null | undefined | LikeRestaurantsDefaultArgs> = $Result.GetResult<Prisma.$LikeRestaurantsPayload, S>

  type LikeRestaurantsCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<LikeRestaurantsFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: LikeRestaurantsCountAggregateInputType | true
    }

  export interface LikeRestaurantsDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['LikeRestaurants'], meta: { name: 'LikeRestaurants' } }
    /**
     * Find zero or one LikeRestaurants that matches the filter.
     * @param {LikeRestaurantsFindUniqueArgs} args - Arguments to find a LikeRestaurants
     * @example
     * // Get one LikeRestaurants
     * const likeRestaurants = await prisma.likeRestaurants.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends LikeRestaurantsFindUniqueArgs>(args: SelectSubset<T, LikeRestaurantsFindUniqueArgs<ExtArgs>>): Prisma__LikeRestaurantsClient<$Result.GetResult<Prisma.$LikeRestaurantsPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one LikeRestaurants that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {LikeRestaurantsFindUniqueOrThrowArgs} args - Arguments to find a LikeRestaurants
     * @example
     * // Get one LikeRestaurants
     * const likeRestaurants = await prisma.likeRestaurants.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends LikeRestaurantsFindUniqueOrThrowArgs>(args: SelectSubset<T, LikeRestaurantsFindUniqueOrThrowArgs<ExtArgs>>): Prisma__LikeRestaurantsClient<$Result.GetResult<Prisma.$LikeRestaurantsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first LikeRestaurants that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LikeRestaurantsFindFirstArgs} args - Arguments to find a LikeRestaurants
     * @example
     * // Get one LikeRestaurants
     * const likeRestaurants = await prisma.likeRestaurants.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends LikeRestaurantsFindFirstArgs>(args?: SelectSubset<T, LikeRestaurantsFindFirstArgs<ExtArgs>>): Prisma__LikeRestaurantsClient<$Result.GetResult<Prisma.$LikeRestaurantsPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first LikeRestaurants that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LikeRestaurantsFindFirstOrThrowArgs} args - Arguments to find a LikeRestaurants
     * @example
     * // Get one LikeRestaurants
     * const likeRestaurants = await prisma.likeRestaurants.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends LikeRestaurantsFindFirstOrThrowArgs>(args?: SelectSubset<T, LikeRestaurantsFindFirstOrThrowArgs<ExtArgs>>): Prisma__LikeRestaurantsClient<$Result.GetResult<Prisma.$LikeRestaurantsPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more LikeRestaurants that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LikeRestaurantsFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all LikeRestaurants
     * const likeRestaurants = await prisma.likeRestaurants.findMany()
     * 
     * // Get first 10 LikeRestaurants
     * const likeRestaurants = await prisma.likeRestaurants.findMany({ take: 10 })
     * 
     * // Only select the `userId`
     * const likeRestaurantsWithUserIdOnly = await prisma.likeRestaurants.findMany({ select: { userId: true } })
     * 
     */
    findMany<T extends LikeRestaurantsFindManyArgs>(args?: SelectSubset<T, LikeRestaurantsFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$LikeRestaurantsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a LikeRestaurants.
     * @param {LikeRestaurantsCreateArgs} args - Arguments to create a LikeRestaurants.
     * @example
     * // Create one LikeRestaurants
     * const LikeRestaurants = await prisma.likeRestaurants.create({
     *   data: {
     *     // ... data to create a LikeRestaurants
     *   }
     * })
     * 
     */
    create<T extends LikeRestaurantsCreateArgs>(args: SelectSubset<T, LikeRestaurantsCreateArgs<ExtArgs>>): Prisma__LikeRestaurantsClient<$Result.GetResult<Prisma.$LikeRestaurantsPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many LikeRestaurants.
     * @param {LikeRestaurantsCreateManyArgs} args - Arguments to create many LikeRestaurants.
     * @example
     * // Create many LikeRestaurants
     * const likeRestaurants = await prisma.likeRestaurants.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends LikeRestaurantsCreateManyArgs>(args?: SelectSubset<T, LikeRestaurantsCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a LikeRestaurants.
     * @param {LikeRestaurantsDeleteArgs} args - Arguments to delete one LikeRestaurants.
     * @example
     * // Delete one LikeRestaurants
     * const LikeRestaurants = await prisma.likeRestaurants.delete({
     *   where: {
     *     // ... filter to delete one LikeRestaurants
     *   }
     * })
     * 
     */
    delete<T extends LikeRestaurantsDeleteArgs>(args: SelectSubset<T, LikeRestaurantsDeleteArgs<ExtArgs>>): Prisma__LikeRestaurantsClient<$Result.GetResult<Prisma.$LikeRestaurantsPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one LikeRestaurants.
     * @param {LikeRestaurantsUpdateArgs} args - Arguments to update one LikeRestaurants.
     * @example
     * // Update one LikeRestaurants
     * const likeRestaurants = await prisma.likeRestaurants.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends LikeRestaurantsUpdateArgs>(args: SelectSubset<T, LikeRestaurantsUpdateArgs<ExtArgs>>): Prisma__LikeRestaurantsClient<$Result.GetResult<Prisma.$LikeRestaurantsPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more LikeRestaurants.
     * @param {LikeRestaurantsDeleteManyArgs} args - Arguments to filter LikeRestaurants to delete.
     * @example
     * // Delete a few LikeRestaurants
     * const { count } = await prisma.likeRestaurants.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends LikeRestaurantsDeleteManyArgs>(args?: SelectSubset<T, LikeRestaurantsDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more LikeRestaurants.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LikeRestaurantsUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many LikeRestaurants
     * const likeRestaurants = await prisma.likeRestaurants.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends LikeRestaurantsUpdateManyArgs>(args: SelectSubset<T, LikeRestaurantsUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one LikeRestaurants.
     * @param {LikeRestaurantsUpsertArgs} args - Arguments to update or create a LikeRestaurants.
     * @example
     * // Update or create a LikeRestaurants
     * const likeRestaurants = await prisma.likeRestaurants.upsert({
     *   create: {
     *     // ... data to create a LikeRestaurants
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the LikeRestaurants we want to update
     *   }
     * })
     */
    upsert<T extends LikeRestaurantsUpsertArgs>(args: SelectSubset<T, LikeRestaurantsUpsertArgs<ExtArgs>>): Prisma__LikeRestaurantsClient<$Result.GetResult<Prisma.$LikeRestaurantsPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of LikeRestaurants.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LikeRestaurantsCountArgs} args - Arguments to filter LikeRestaurants to count.
     * @example
     * // Count the number of LikeRestaurants
     * const count = await prisma.likeRestaurants.count({
     *   where: {
     *     // ... the filter for the LikeRestaurants we want to count
     *   }
     * })
    **/
    count<T extends LikeRestaurantsCountArgs>(
      args?: Subset<T, LikeRestaurantsCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], LikeRestaurantsCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a LikeRestaurants.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LikeRestaurantsAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends LikeRestaurantsAggregateArgs>(args: Subset<T, LikeRestaurantsAggregateArgs>): Prisma.PrismaPromise<GetLikeRestaurantsAggregateType<T>>

    /**
     * Group by LikeRestaurants.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LikeRestaurantsGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends LikeRestaurantsGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: LikeRestaurantsGroupByArgs['orderBy'] }
        : { orderBy?: LikeRestaurantsGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, LikeRestaurantsGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetLikeRestaurantsGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the LikeRestaurants model
   */
  readonly fields: LikeRestaurantsFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for LikeRestaurants.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__LikeRestaurantsClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    Users<T extends UsersDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UsersDefaultArgs<ExtArgs>>): Prisma__UsersClient<$Result.GetResult<Prisma.$UsersPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    Restaurants<T extends RestaurantsDefaultArgs<ExtArgs> = {}>(args?: Subset<T, RestaurantsDefaultArgs<ExtArgs>>): Prisma__RestaurantsClient<$Result.GetResult<Prisma.$RestaurantsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the LikeRestaurants model
   */
  interface LikeRestaurantsFieldRefs {
    readonly userId: FieldRef<"LikeRestaurants", 'Int'>
    readonly resId: FieldRef<"LikeRestaurants", 'Int'>
    readonly dateLike: FieldRef<"LikeRestaurants", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * LikeRestaurants findUnique
   */
  export type LikeRestaurantsFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LikeRestaurants
     */
    select?: LikeRestaurantsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LikeRestaurants
     */
    omit?: LikeRestaurantsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LikeRestaurantsInclude<ExtArgs> | null
    /**
     * Filter, which LikeRestaurants to fetch.
     */
    where: LikeRestaurantsWhereUniqueInput
  }

  /**
   * LikeRestaurants findUniqueOrThrow
   */
  export type LikeRestaurantsFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LikeRestaurants
     */
    select?: LikeRestaurantsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LikeRestaurants
     */
    omit?: LikeRestaurantsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LikeRestaurantsInclude<ExtArgs> | null
    /**
     * Filter, which LikeRestaurants to fetch.
     */
    where: LikeRestaurantsWhereUniqueInput
  }

  /**
   * LikeRestaurants findFirst
   */
  export type LikeRestaurantsFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LikeRestaurants
     */
    select?: LikeRestaurantsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LikeRestaurants
     */
    omit?: LikeRestaurantsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LikeRestaurantsInclude<ExtArgs> | null
    /**
     * Filter, which LikeRestaurants to fetch.
     */
    where?: LikeRestaurantsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of LikeRestaurants to fetch.
     */
    orderBy?: LikeRestaurantsOrderByWithRelationInput | LikeRestaurantsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for LikeRestaurants.
     */
    cursor?: LikeRestaurantsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` LikeRestaurants from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` LikeRestaurants.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of LikeRestaurants.
     */
    distinct?: LikeRestaurantsScalarFieldEnum | LikeRestaurantsScalarFieldEnum[]
  }

  /**
   * LikeRestaurants findFirstOrThrow
   */
  export type LikeRestaurantsFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LikeRestaurants
     */
    select?: LikeRestaurantsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LikeRestaurants
     */
    omit?: LikeRestaurantsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LikeRestaurantsInclude<ExtArgs> | null
    /**
     * Filter, which LikeRestaurants to fetch.
     */
    where?: LikeRestaurantsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of LikeRestaurants to fetch.
     */
    orderBy?: LikeRestaurantsOrderByWithRelationInput | LikeRestaurantsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for LikeRestaurants.
     */
    cursor?: LikeRestaurantsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` LikeRestaurants from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` LikeRestaurants.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of LikeRestaurants.
     */
    distinct?: LikeRestaurantsScalarFieldEnum | LikeRestaurantsScalarFieldEnum[]
  }

  /**
   * LikeRestaurants findMany
   */
  export type LikeRestaurantsFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LikeRestaurants
     */
    select?: LikeRestaurantsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LikeRestaurants
     */
    omit?: LikeRestaurantsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LikeRestaurantsInclude<ExtArgs> | null
    /**
     * Filter, which LikeRestaurants to fetch.
     */
    where?: LikeRestaurantsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of LikeRestaurants to fetch.
     */
    orderBy?: LikeRestaurantsOrderByWithRelationInput | LikeRestaurantsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing LikeRestaurants.
     */
    cursor?: LikeRestaurantsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` LikeRestaurants from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` LikeRestaurants.
     */
    skip?: number
    distinct?: LikeRestaurantsScalarFieldEnum | LikeRestaurantsScalarFieldEnum[]
  }

  /**
   * LikeRestaurants create
   */
  export type LikeRestaurantsCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LikeRestaurants
     */
    select?: LikeRestaurantsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LikeRestaurants
     */
    omit?: LikeRestaurantsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LikeRestaurantsInclude<ExtArgs> | null
    /**
     * The data needed to create a LikeRestaurants.
     */
    data: XOR<LikeRestaurantsCreateInput, LikeRestaurantsUncheckedCreateInput>
  }

  /**
   * LikeRestaurants createMany
   */
  export type LikeRestaurantsCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many LikeRestaurants.
     */
    data: LikeRestaurantsCreateManyInput | LikeRestaurantsCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * LikeRestaurants update
   */
  export type LikeRestaurantsUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LikeRestaurants
     */
    select?: LikeRestaurantsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LikeRestaurants
     */
    omit?: LikeRestaurantsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LikeRestaurantsInclude<ExtArgs> | null
    /**
     * The data needed to update a LikeRestaurants.
     */
    data: XOR<LikeRestaurantsUpdateInput, LikeRestaurantsUncheckedUpdateInput>
    /**
     * Choose, which LikeRestaurants to update.
     */
    where: LikeRestaurantsWhereUniqueInput
  }

  /**
   * LikeRestaurants updateMany
   */
  export type LikeRestaurantsUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update LikeRestaurants.
     */
    data: XOR<LikeRestaurantsUpdateManyMutationInput, LikeRestaurantsUncheckedUpdateManyInput>
    /**
     * Filter which LikeRestaurants to update
     */
    where?: LikeRestaurantsWhereInput
    /**
     * Limit how many LikeRestaurants to update.
     */
    limit?: number
  }

  /**
   * LikeRestaurants upsert
   */
  export type LikeRestaurantsUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LikeRestaurants
     */
    select?: LikeRestaurantsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LikeRestaurants
     */
    omit?: LikeRestaurantsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LikeRestaurantsInclude<ExtArgs> | null
    /**
     * The filter to search for the LikeRestaurants to update in case it exists.
     */
    where: LikeRestaurantsWhereUniqueInput
    /**
     * In case the LikeRestaurants found by the `where` argument doesn't exist, create a new LikeRestaurants with this data.
     */
    create: XOR<LikeRestaurantsCreateInput, LikeRestaurantsUncheckedCreateInput>
    /**
     * In case the LikeRestaurants was found with the provided `where` argument, update it with this data.
     */
    update: XOR<LikeRestaurantsUpdateInput, LikeRestaurantsUncheckedUpdateInput>
  }

  /**
   * LikeRestaurants delete
   */
  export type LikeRestaurantsDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LikeRestaurants
     */
    select?: LikeRestaurantsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LikeRestaurants
     */
    omit?: LikeRestaurantsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LikeRestaurantsInclude<ExtArgs> | null
    /**
     * Filter which LikeRestaurants to delete.
     */
    where: LikeRestaurantsWhereUniqueInput
  }

  /**
   * LikeRestaurants deleteMany
   */
  export type LikeRestaurantsDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which LikeRestaurants to delete
     */
    where?: LikeRestaurantsWhereInput
    /**
     * Limit how many LikeRestaurants to delete.
     */
    limit?: number
  }

  /**
   * LikeRestaurants without action
   */
  export type LikeRestaurantsDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LikeRestaurants
     */
    select?: LikeRestaurantsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LikeRestaurants
     */
    omit?: LikeRestaurantsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LikeRestaurantsInclude<ExtArgs> | null
  }


  /**
   * Model Orders
   */

  export type AggregateOrders = {
    _count: OrdersCountAggregateOutputType | null
    _avg: OrdersAvgAggregateOutputType | null
    _sum: OrdersSumAggregateOutputType | null
    _min: OrdersMinAggregateOutputType | null
    _max: OrdersMaxAggregateOutputType | null
  }

  export type OrdersAvgAggregateOutputType = {
    id: number | null
    userId: number | null
    foodId: number | null
    amount: number | null
    deletedBy: number | null
  }

  export type OrdersSumAggregateOutputType = {
    id: number | null
    userId: number | null
    foodId: number | null
    amount: number | null
    deletedBy: number | null
  }

  export type OrdersMinAggregateOutputType = {
    id: number | null
    userId: number | null
    foodId: number | null
    amount: number | null
    code: string | null
    arrSubId: string | null
    deletedBy: number | null
    isDeleted: boolean | null
    deletedAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type OrdersMaxAggregateOutputType = {
    id: number | null
    userId: number | null
    foodId: number | null
    amount: number | null
    code: string | null
    arrSubId: string | null
    deletedBy: number | null
    isDeleted: boolean | null
    deletedAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type OrdersCountAggregateOutputType = {
    id: number
    userId: number
    foodId: number
    amount: number
    code: number
    arrSubId: number
    deletedBy: number
    isDeleted: number
    deletedAt: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type OrdersAvgAggregateInputType = {
    id?: true
    userId?: true
    foodId?: true
    amount?: true
    deletedBy?: true
  }

  export type OrdersSumAggregateInputType = {
    id?: true
    userId?: true
    foodId?: true
    amount?: true
    deletedBy?: true
  }

  export type OrdersMinAggregateInputType = {
    id?: true
    userId?: true
    foodId?: true
    amount?: true
    code?: true
    arrSubId?: true
    deletedBy?: true
    isDeleted?: true
    deletedAt?: true
    createdAt?: true
    updatedAt?: true
  }

  export type OrdersMaxAggregateInputType = {
    id?: true
    userId?: true
    foodId?: true
    amount?: true
    code?: true
    arrSubId?: true
    deletedBy?: true
    isDeleted?: true
    deletedAt?: true
    createdAt?: true
    updatedAt?: true
  }

  export type OrdersCountAggregateInputType = {
    id?: true
    userId?: true
    foodId?: true
    amount?: true
    code?: true
    arrSubId?: true
    deletedBy?: true
    isDeleted?: true
    deletedAt?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type OrdersAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Orders to aggregate.
     */
    where?: OrdersWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Orders to fetch.
     */
    orderBy?: OrdersOrderByWithRelationInput | OrdersOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: OrdersWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Orders from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Orders.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Orders
    **/
    _count?: true | OrdersCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: OrdersAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: OrdersSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: OrdersMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: OrdersMaxAggregateInputType
  }

  export type GetOrdersAggregateType<T extends OrdersAggregateArgs> = {
        [P in keyof T & keyof AggregateOrders]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateOrders[P]>
      : GetScalarType<T[P], AggregateOrders[P]>
  }




  export type OrdersGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: OrdersWhereInput
    orderBy?: OrdersOrderByWithAggregationInput | OrdersOrderByWithAggregationInput[]
    by: OrdersScalarFieldEnum[] | OrdersScalarFieldEnum
    having?: OrdersScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: OrdersCountAggregateInputType | true
    _avg?: OrdersAvgAggregateInputType
    _sum?: OrdersSumAggregateInputType
    _min?: OrdersMinAggregateInputType
    _max?: OrdersMaxAggregateInputType
  }

  export type OrdersGroupByOutputType = {
    id: number
    userId: number | null
    foodId: number | null
    amount: number | null
    code: string | null
    arrSubId: string | null
    deletedBy: number
    isDeleted: boolean
    deletedAt: Date
    createdAt: Date
    updatedAt: Date
    _count: OrdersCountAggregateOutputType | null
    _avg: OrdersAvgAggregateOutputType | null
    _sum: OrdersSumAggregateOutputType | null
    _min: OrdersMinAggregateOutputType | null
    _max: OrdersMaxAggregateOutputType | null
  }

  type GetOrdersGroupByPayload<T extends OrdersGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<OrdersGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof OrdersGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], OrdersGroupByOutputType[P]>
            : GetScalarType<T[P], OrdersGroupByOutputType[P]>
        }
      >
    >


  export type OrdersSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    foodId?: boolean
    amount?: boolean
    code?: boolean
    arrSubId?: boolean
    deletedBy?: boolean
    isDeleted?: boolean
    deletedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    Users?: boolean | Orders$UsersArgs<ExtArgs>
    Foods?: boolean | Orders$FoodsArgs<ExtArgs>
  }, ExtArgs["result"]["orders"]>



  export type OrdersSelectScalar = {
    id?: boolean
    userId?: boolean
    foodId?: boolean
    amount?: boolean
    code?: boolean
    arrSubId?: boolean
    deletedBy?: boolean
    isDeleted?: boolean
    deletedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type OrdersOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "userId" | "foodId" | "amount" | "code" | "arrSubId" | "deletedBy" | "isDeleted" | "deletedAt" | "createdAt" | "updatedAt", ExtArgs["result"]["orders"]>
  export type OrdersInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    Users?: boolean | Orders$UsersArgs<ExtArgs>
    Foods?: boolean | Orders$FoodsArgs<ExtArgs>
  }

  export type $OrdersPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Orders"
    objects: {
      Users: Prisma.$UsersPayload<ExtArgs> | null
      Foods: Prisma.$FoodsPayload<ExtArgs> | null
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      userId: number | null
      foodId: number | null
      amount: number | null
      code: string | null
      arrSubId: string | null
      deletedBy: number
      isDeleted: boolean
      deletedAt: Date
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["orders"]>
    composites: {}
  }

  type OrdersGetPayload<S extends boolean | null | undefined | OrdersDefaultArgs> = $Result.GetResult<Prisma.$OrdersPayload, S>

  type OrdersCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<OrdersFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: OrdersCountAggregateInputType | true
    }

  export interface OrdersDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Orders'], meta: { name: 'Orders' } }
    /**
     * Find zero or one Orders that matches the filter.
     * @param {OrdersFindUniqueArgs} args - Arguments to find a Orders
     * @example
     * // Get one Orders
     * const orders = await prisma.orders.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends OrdersFindUniqueArgs>(args: SelectSubset<T, OrdersFindUniqueArgs<ExtArgs>>): Prisma__OrdersClient<$Result.GetResult<Prisma.$OrdersPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Orders that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {OrdersFindUniqueOrThrowArgs} args - Arguments to find a Orders
     * @example
     * // Get one Orders
     * const orders = await prisma.orders.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends OrdersFindUniqueOrThrowArgs>(args: SelectSubset<T, OrdersFindUniqueOrThrowArgs<ExtArgs>>): Prisma__OrdersClient<$Result.GetResult<Prisma.$OrdersPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Orders that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrdersFindFirstArgs} args - Arguments to find a Orders
     * @example
     * // Get one Orders
     * const orders = await prisma.orders.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends OrdersFindFirstArgs>(args?: SelectSubset<T, OrdersFindFirstArgs<ExtArgs>>): Prisma__OrdersClient<$Result.GetResult<Prisma.$OrdersPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Orders that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrdersFindFirstOrThrowArgs} args - Arguments to find a Orders
     * @example
     * // Get one Orders
     * const orders = await prisma.orders.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends OrdersFindFirstOrThrowArgs>(args?: SelectSubset<T, OrdersFindFirstOrThrowArgs<ExtArgs>>): Prisma__OrdersClient<$Result.GetResult<Prisma.$OrdersPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Orders that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrdersFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Orders
     * const orders = await prisma.orders.findMany()
     * 
     * // Get first 10 Orders
     * const orders = await prisma.orders.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const ordersWithIdOnly = await prisma.orders.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends OrdersFindManyArgs>(args?: SelectSubset<T, OrdersFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OrdersPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Orders.
     * @param {OrdersCreateArgs} args - Arguments to create a Orders.
     * @example
     * // Create one Orders
     * const Orders = await prisma.orders.create({
     *   data: {
     *     // ... data to create a Orders
     *   }
     * })
     * 
     */
    create<T extends OrdersCreateArgs>(args: SelectSubset<T, OrdersCreateArgs<ExtArgs>>): Prisma__OrdersClient<$Result.GetResult<Prisma.$OrdersPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Orders.
     * @param {OrdersCreateManyArgs} args - Arguments to create many Orders.
     * @example
     * // Create many Orders
     * const orders = await prisma.orders.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends OrdersCreateManyArgs>(args?: SelectSubset<T, OrdersCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Orders.
     * @param {OrdersDeleteArgs} args - Arguments to delete one Orders.
     * @example
     * // Delete one Orders
     * const Orders = await prisma.orders.delete({
     *   where: {
     *     // ... filter to delete one Orders
     *   }
     * })
     * 
     */
    delete<T extends OrdersDeleteArgs>(args: SelectSubset<T, OrdersDeleteArgs<ExtArgs>>): Prisma__OrdersClient<$Result.GetResult<Prisma.$OrdersPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Orders.
     * @param {OrdersUpdateArgs} args - Arguments to update one Orders.
     * @example
     * // Update one Orders
     * const orders = await prisma.orders.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends OrdersUpdateArgs>(args: SelectSubset<T, OrdersUpdateArgs<ExtArgs>>): Prisma__OrdersClient<$Result.GetResult<Prisma.$OrdersPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Orders.
     * @param {OrdersDeleteManyArgs} args - Arguments to filter Orders to delete.
     * @example
     * // Delete a few Orders
     * const { count } = await prisma.orders.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends OrdersDeleteManyArgs>(args?: SelectSubset<T, OrdersDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Orders.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrdersUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Orders
     * const orders = await prisma.orders.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends OrdersUpdateManyArgs>(args: SelectSubset<T, OrdersUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Orders.
     * @param {OrdersUpsertArgs} args - Arguments to update or create a Orders.
     * @example
     * // Update or create a Orders
     * const orders = await prisma.orders.upsert({
     *   create: {
     *     // ... data to create a Orders
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Orders we want to update
     *   }
     * })
     */
    upsert<T extends OrdersUpsertArgs>(args: SelectSubset<T, OrdersUpsertArgs<ExtArgs>>): Prisma__OrdersClient<$Result.GetResult<Prisma.$OrdersPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Orders.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrdersCountArgs} args - Arguments to filter Orders to count.
     * @example
     * // Count the number of Orders
     * const count = await prisma.orders.count({
     *   where: {
     *     // ... the filter for the Orders we want to count
     *   }
     * })
    **/
    count<T extends OrdersCountArgs>(
      args?: Subset<T, OrdersCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], OrdersCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Orders.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrdersAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends OrdersAggregateArgs>(args: Subset<T, OrdersAggregateArgs>): Prisma.PrismaPromise<GetOrdersAggregateType<T>>

    /**
     * Group by Orders.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrdersGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends OrdersGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: OrdersGroupByArgs['orderBy'] }
        : { orderBy?: OrdersGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, OrdersGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetOrdersGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Orders model
   */
  readonly fields: OrdersFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Orders.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__OrdersClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    Users<T extends Orders$UsersArgs<ExtArgs> = {}>(args?: Subset<T, Orders$UsersArgs<ExtArgs>>): Prisma__UsersClient<$Result.GetResult<Prisma.$UsersPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    Foods<T extends Orders$FoodsArgs<ExtArgs> = {}>(args?: Subset<T, Orders$FoodsArgs<ExtArgs>>): Prisma__FoodsClient<$Result.GetResult<Prisma.$FoodsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Orders model
   */
  interface OrdersFieldRefs {
    readonly id: FieldRef<"Orders", 'Int'>
    readonly userId: FieldRef<"Orders", 'Int'>
    readonly foodId: FieldRef<"Orders", 'Int'>
    readonly amount: FieldRef<"Orders", 'Int'>
    readonly code: FieldRef<"Orders", 'String'>
    readonly arrSubId: FieldRef<"Orders", 'String'>
    readonly deletedBy: FieldRef<"Orders", 'Int'>
    readonly isDeleted: FieldRef<"Orders", 'Boolean'>
    readonly deletedAt: FieldRef<"Orders", 'DateTime'>
    readonly createdAt: FieldRef<"Orders", 'DateTime'>
    readonly updatedAt: FieldRef<"Orders", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Orders findUnique
   */
  export type OrdersFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Orders
     */
    select?: OrdersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Orders
     */
    omit?: OrdersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrdersInclude<ExtArgs> | null
    /**
     * Filter, which Orders to fetch.
     */
    where: OrdersWhereUniqueInput
  }

  /**
   * Orders findUniqueOrThrow
   */
  export type OrdersFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Orders
     */
    select?: OrdersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Orders
     */
    omit?: OrdersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrdersInclude<ExtArgs> | null
    /**
     * Filter, which Orders to fetch.
     */
    where: OrdersWhereUniqueInput
  }

  /**
   * Orders findFirst
   */
  export type OrdersFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Orders
     */
    select?: OrdersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Orders
     */
    omit?: OrdersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrdersInclude<ExtArgs> | null
    /**
     * Filter, which Orders to fetch.
     */
    where?: OrdersWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Orders to fetch.
     */
    orderBy?: OrdersOrderByWithRelationInput | OrdersOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Orders.
     */
    cursor?: OrdersWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Orders from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Orders.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Orders.
     */
    distinct?: OrdersScalarFieldEnum | OrdersScalarFieldEnum[]
  }

  /**
   * Orders findFirstOrThrow
   */
  export type OrdersFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Orders
     */
    select?: OrdersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Orders
     */
    omit?: OrdersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrdersInclude<ExtArgs> | null
    /**
     * Filter, which Orders to fetch.
     */
    where?: OrdersWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Orders to fetch.
     */
    orderBy?: OrdersOrderByWithRelationInput | OrdersOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Orders.
     */
    cursor?: OrdersWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Orders from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Orders.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Orders.
     */
    distinct?: OrdersScalarFieldEnum | OrdersScalarFieldEnum[]
  }

  /**
   * Orders findMany
   */
  export type OrdersFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Orders
     */
    select?: OrdersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Orders
     */
    omit?: OrdersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrdersInclude<ExtArgs> | null
    /**
     * Filter, which Orders to fetch.
     */
    where?: OrdersWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Orders to fetch.
     */
    orderBy?: OrdersOrderByWithRelationInput | OrdersOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Orders.
     */
    cursor?: OrdersWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Orders from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Orders.
     */
    skip?: number
    distinct?: OrdersScalarFieldEnum | OrdersScalarFieldEnum[]
  }

  /**
   * Orders create
   */
  export type OrdersCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Orders
     */
    select?: OrdersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Orders
     */
    omit?: OrdersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrdersInclude<ExtArgs> | null
    /**
     * The data needed to create a Orders.
     */
    data?: XOR<OrdersCreateInput, OrdersUncheckedCreateInput>
  }

  /**
   * Orders createMany
   */
  export type OrdersCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Orders.
     */
    data: OrdersCreateManyInput | OrdersCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Orders update
   */
  export type OrdersUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Orders
     */
    select?: OrdersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Orders
     */
    omit?: OrdersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrdersInclude<ExtArgs> | null
    /**
     * The data needed to update a Orders.
     */
    data: XOR<OrdersUpdateInput, OrdersUncheckedUpdateInput>
    /**
     * Choose, which Orders to update.
     */
    where: OrdersWhereUniqueInput
  }

  /**
   * Orders updateMany
   */
  export type OrdersUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Orders.
     */
    data: XOR<OrdersUpdateManyMutationInput, OrdersUncheckedUpdateManyInput>
    /**
     * Filter which Orders to update
     */
    where?: OrdersWhereInput
    /**
     * Limit how many Orders to update.
     */
    limit?: number
  }

  /**
   * Orders upsert
   */
  export type OrdersUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Orders
     */
    select?: OrdersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Orders
     */
    omit?: OrdersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrdersInclude<ExtArgs> | null
    /**
     * The filter to search for the Orders to update in case it exists.
     */
    where: OrdersWhereUniqueInput
    /**
     * In case the Orders found by the `where` argument doesn't exist, create a new Orders with this data.
     */
    create: XOR<OrdersCreateInput, OrdersUncheckedCreateInput>
    /**
     * In case the Orders was found with the provided `where` argument, update it with this data.
     */
    update: XOR<OrdersUpdateInput, OrdersUncheckedUpdateInput>
  }

  /**
   * Orders delete
   */
  export type OrdersDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Orders
     */
    select?: OrdersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Orders
     */
    omit?: OrdersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrdersInclude<ExtArgs> | null
    /**
     * Filter which Orders to delete.
     */
    where: OrdersWhereUniqueInput
  }

  /**
   * Orders deleteMany
   */
  export type OrdersDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Orders to delete
     */
    where?: OrdersWhereInput
    /**
     * Limit how many Orders to delete.
     */
    limit?: number
  }

  /**
   * Orders.Users
   */
  export type Orders$UsersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Users
     */
    select?: UsersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Users
     */
    omit?: UsersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsersInclude<ExtArgs> | null
    where?: UsersWhereInput
  }

  /**
   * Orders.Foods
   */
  export type Orders$FoodsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Foods
     */
    select?: FoodsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Foods
     */
    omit?: FoodsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FoodsInclude<ExtArgs> | null
    where?: FoodsWhereInput
  }

  /**
   * Orders without action
   */
  export type OrdersDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Orders
     */
    select?: OrdersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Orders
     */
    omit?: OrdersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrdersInclude<ExtArgs> | null
  }


  /**
   * Model RateRestaurants
   */

  export type AggregateRateRestaurants = {
    _count: RateRestaurantsCountAggregateOutputType | null
    _avg: RateRestaurantsAvgAggregateOutputType | null
    _sum: RateRestaurantsSumAggregateOutputType | null
    _min: RateRestaurantsMinAggregateOutputType | null
    _max: RateRestaurantsMaxAggregateOutputType | null
  }

  export type RateRestaurantsAvgAggregateOutputType = {
    userId: number | null
    resId: number | null
    amount: number | null
  }

  export type RateRestaurantsSumAggregateOutputType = {
    userId: number | null
    resId: number | null
    amount: number | null
  }

  export type RateRestaurantsMinAggregateOutputType = {
    userId: number | null
    resId: number | null
    amount: number | null
    dateRate: Date | null
  }

  export type RateRestaurantsMaxAggregateOutputType = {
    userId: number | null
    resId: number | null
    amount: number | null
    dateRate: Date | null
  }

  export type RateRestaurantsCountAggregateOutputType = {
    userId: number
    resId: number
    amount: number
    dateRate: number
    _all: number
  }


  export type RateRestaurantsAvgAggregateInputType = {
    userId?: true
    resId?: true
    amount?: true
  }

  export type RateRestaurantsSumAggregateInputType = {
    userId?: true
    resId?: true
    amount?: true
  }

  export type RateRestaurantsMinAggregateInputType = {
    userId?: true
    resId?: true
    amount?: true
    dateRate?: true
  }

  export type RateRestaurantsMaxAggregateInputType = {
    userId?: true
    resId?: true
    amount?: true
    dateRate?: true
  }

  export type RateRestaurantsCountAggregateInputType = {
    userId?: true
    resId?: true
    amount?: true
    dateRate?: true
    _all?: true
  }

  export type RateRestaurantsAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which RateRestaurants to aggregate.
     */
    where?: RateRestaurantsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RateRestaurants to fetch.
     */
    orderBy?: RateRestaurantsOrderByWithRelationInput | RateRestaurantsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: RateRestaurantsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RateRestaurants from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RateRestaurants.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned RateRestaurants
    **/
    _count?: true | RateRestaurantsCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: RateRestaurantsAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: RateRestaurantsSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: RateRestaurantsMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: RateRestaurantsMaxAggregateInputType
  }

  export type GetRateRestaurantsAggregateType<T extends RateRestaurantsAggregateArgs> = {
        [P in keyof T & keyof AggregateRateRestaurants]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateRateRestaurants[P]>
      : GetScalarType<T[P], AggregateRateRestaurants[P]>
  }




  export type RateRestaurantsGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RateRestaurantsWhereInput
    orderBy?: RateRestaurantsOrderByWithAggregationInput | RateRestaurantsOrderByWithAggregationInput[]
    by: RateRestaurantsScalarFieldEnum[] | RateRestaurantsScalarFieldEnum
    having?: RateRestaurantsScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: RateRestaurantsCountAggregateInputType | true
    _avg?: RateRestaurantsAvgAggregateInputType
    _sum?: RateRestaurantsSumAggregateInputType
    _min?: RateRestaurantsMinAggregateInputType
    _max?: RateRestaurantsMaxAggregateInputType
  }

  export type RateRestaurantsGroupByOutputType = {
    userId: number
    resId: number
    amount: number | null
    dateRate: Date | null
    _count: RateRestaurantsCountAggregateOutputType | null
    _avg: RateRestaurantsAvgAggregateOutputType | null
    _sum: RateRestaurantsSumAggregateOutputType | null
    _min: RateRestaurantsMinAggregateOutputType | null
    _max: RateRestaurantsMaxAggregateOutputType | null
  }

  type GetRateRestaurantsGroupByPayload<T extends RateRestaurantsGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<RateRestaurantsGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof RateRestaurantsGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], RateRestaurantsGroupByOutputType[P]>
            : GetScalarType<T[P], RateRestaurantsGroupByOutputType[P]>
        }
      >
    >


  export type RateRestaurantsSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    userId?: boolean
    resId?: boolean
    amount?: boolean
    dateRate?: boolean
    Users?: boolean | UsersDefaultArgs<ExtArgs>
    Restaurants?: boolean | RestaurantsDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["rateRestaurants"]>



  export type RateRestaurantsSelectScalar = {
    userId?: boolean
    resId?: boolean
    amount?: boolean
    dateRate?: boolean
  }

  export type RateRestaurantsOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"userId" | "resId" | "amount" | "dateRate", ExtArgs["result"]["rateRestaurants"]>
  export type RateRestaurantsInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    Users?: boolean | UsersDefaultArgs<ExtArgs>
    Restaurants?: boolean | RestaurantsDefaultArgs<ExtArgs>
  }

  export type $RateRestaurantsPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "RateRestaurants"
    objects: {
      Users: Prisma.$UsersPayload<ExtArgs>
      Restaurants: Prisma.$RestaurantsPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      userId: number
      resId: number
      amount: number | null
      dateRate: Date | null
    }, ExtArgs["result"]["rateRestaurants"]>
    composites: {}
  }

  type RateRestaurantsGetPayload<S extends boolean | null | undefined | RateRestaurantsDefaultArgs> = $Result.GetResult<Prisma.$RateRestaurantsPayload, S>

  type RateRestaurantsCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<RateRestaurantsFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: RateRestaurantsCountAggregateInputType | true
    }

  export interface RateRestaurantsDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['RateRestaurants'], meta: { name: 'RateRestaurants' } }
    /**
     * Find zero or one RateRestaurants that matches the filter.
     * @param {RateRestaurantsFindUniqueArgs} args - Arguments to find a RateRestaurants
     * @example
     * // Get one RateRestaurants
     * const rateRestaurants = await prisma.rateRestaurants.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends RateRestaurantsFindUniqueArgs>(args: SelectSubset<T, RateRestaurantsFindUniqueArgs<ExtArgs>>): Prisma__RateRestaurantsClient<$Result.GetResult<Prisma.$RateRestaurantsPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one RateRestaurants that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {RateRestaurantsFindUniqueOrThrowArgs} args - Arguments to find a RateRestaurants
     * @example
     * // Get one RateRestaurants
     * const rateRestaurants = await prisma.rateRestaurants.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends RateRestaurantsFindUniqueOrThrowArgs>(args: SelectSubset<T, RateRestaurantsFindUniqueOrThrowArgs<ExtArgs>>): Prisma__RateRestaurantsClient<$Result.GetResult<Prisma.$RateRestaurantsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first RateRestaurants that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RateRestaurantsFindFirstArgs} args - Arguments to find a RateRestaurants
     * @example
     * // Get one RateRestaurants
     * const rateRestaurants = await prisma.rateRestaurants.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends RateRestaurantsFindFirstArgs>(args?: SelectSubset<T, RateRestaurantsFindFirstArgs<ExtArgs>>): Prisma__RateRestaurantsClient<$Result.GetResult<Prisma.$RateRestaurantsPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first RateRestaurants that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RateRestaurantsFindFirstOrThrowArgs} args - Arguments to find a RateRestaurants
     * @example
     * // Get one RateRestaurants
     * const rateRestaurants = await prisma.rateRestaurants.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends RateRestaurantsFindFirstOrThrowArgs>(args?: SelectSubset<T, RateRestaurantsFindFirstOrThrowArgs<ExtArgs>>): Prisma__RateRestaurantsClient<$Result.GetResult<Prisma.$RateRestaurantsPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more RateRestaurants that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RateRestaurantsFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all RateRestaurants
     * const rateRestaurants = await prisma.rateRestaurants.findMany()
     * 
     * // Get first 10 RateRestaurants
     * const rateRestaurants = await prisma.rateRestaurants.findMany({ take: 10 })
     * 
     * // Only select the `userId`
     * const rateRestaurantsWithUserIdOnly = await prisma.rateRestaurants.findMany({ select: { userId: true } })
     * 
     */
    findMany<T extends RateRestaurantsFindManyArgs>(args?: SelectSubset<T, RateRestaurantsFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RateRestaurantsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a RateRestaurants.
     * @param {RateRestaurantsCreateArgs} args - Arguments to create a RateRestaurants.
     * @example
     * // Create one RateRestaurants
     * const RateRestaurants = await prisma.rateRestaurants.create({
     *   data: {
     *     // ... data to create a RateRestaurants
     *   }
     * })
     * 
     */
    create<T extends RateRestaurantsCreateArgs>(args: SelectSubset<T, RateRestaurantsCreateArgs<ExtArgs>>): Prisma__RateRestaurantsClient<$Result.GetResult<Prisma.$RateRestaurantsPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many RateRestaurants.
     * @param {RateRestaurantsCreateManyArgs} args - Arguments to create many RateRestaurants.
     * @example
     * // Create many RateRestaurants
     * const rateRestaurants = await prisma.rateRestaurants.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends RateRestaurantsCreateManyArgs>(args?: SelectSubset<T, RateRestaurantsCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a RateRestaurants.
     * @param {RateRestaurantsDeleteArgs} args - Arguments to delete one RateRestaurants.
     * @example
     * // Delete one RateRestaurants
     * const RateRestaurants = await prisma.rateRestaurants.delete({
     *   where: {
     *     // ... filter to delete one RateRestaurants
     *   }
     * })
     * 
     */
    delete<T extends RateRestaurantsDeleteArgs>(args: SelectSubset<T, RateRestaurantsDeleteArgs<ExtArgs>>): Prisma__RateRestaurantsClient<$Result.GetResult<Prisma.$RateRestaurantsPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one RateRestaurants.
     * @param {RateRestaurantsUpdateArgs} args - Arguments to update one RateRestaurants.
     * @example
     * // Update one RateRestaurants
     * const rateRestaurants = await prisma.rateRestaurants.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends RateRestaurantsUpdateArgs>(args: SelectSubset<T, RateRestaurantsUpdateArgs<ExtArgs>>): Prisma__RateRestaurantsClient<$Result.GetResult<Prisma.$RateRestaurantsPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more RateRestaurants.
     * @param {RateRestaurantsDeleteManyArgs} args - Arguments to filter RateRestaurants to delete.
     * @example
     * // Delete a few RateRestaurants
     * const { count } = await prisma.rateRestaurants.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends RateRestaurantsDeleteManyArgs>(args?: SelectSubset<T, RateRestaurantsDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more RateRestaurants.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RateRestaurantsUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many RateRestaurants
     * const rateRestaurants = await prisma.rateRestaurants.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends RateRestaurantsUpdateManyArgs>(args: SelectSubset<T, RateRestaurantsUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one RateRestaurants.
     * @param {RateRestaurantsUpsertArgs} args - Arguments to update or create a RateRestaurants.
     * @example
     * // Update or create a RateRestaurants
     * const rateRestaurants = await prisma.rateRestaurants.upsert({
     *   create: {
     *     // ... data to create a RateRestaurants
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the RateRestaurants we want to update
     *   }
     * })
     */
    upsert<T extends RateRestaurantsUpsertArgs>(args: SelectSubset<T, RateRestaurantsUpsertArgs<ExtArgs>>): Prisma__RateRestaurantsClient<$Result.GetResult<Prisma.$RateRestaurantsPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of RateRestaurants.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RateRestaurantsCountArgs} args - Arguments to filter RateRestaurants to count.
     * @example
     * // Count the number of RateRestaurants
     * const count = await prisma.rateRestaurants.count({
     *   where: {
     *     // ... the filter for the RateRestaurants we want to count
     *   }
     * })
    **/
    count<T extends RateRestaurantsCountArgs>(
      args?: Subset<T, RateRestaurantsCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], RateRestaurantsCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a RateRestaurants.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RateRestaurantsAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends RateRestaurantsAggregateArgs>(args: Subset<T, RateRestaurantsAggregateArgs>): Prisma.PrismaPromise<GetRateRestaurantsAggregateType<T>>

    /**
     * Group by RateRestaurants.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RateRestaurantsGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends RateRestaurantsGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: RateRestaurantsGroupByArgs['orderBy'] }
        : { orderBy?: RateRestaurantsGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, RateRestaurantsGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetRateRestaurantsGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the RateRestaurants model
   */
  readonly fields: RateRestaurantsFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for RateRestaurants.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__RateRestaurantsClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    Users<T extends UsersDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UsersDefaultArgs<ExtArgs>>): Prisma__UsersClient<$Result.GetResult<Prisma.$UsersPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    Restaurants<T extends RestaurantsDefaultArgs<ExtArgs> = {}>(args?: Subset<T, RestaurantsDefaultArgs<ExtArgs>>): Prisma__RestaurantsClient<$Result.GetResult<Prisma.$RestaurantsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the RateRestaurants model
   */
  interface RateRestaurantsFieldRefs {
    readonly userId: FieldRef<"RateRestaurants", 'Int'>
    readonly resId: FieldRef<"RateRestaurants", 'Int'>
    readonly amount: FieldRef<"RateRestaurants", 'Int'>
    readonly dateRate: FieldRef<"RateRestaurants", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * RateRestaurants findUnique
   */
  export type RateRestaurantsFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RateRestaurants
     */
    select?: RateRestaurantsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RateRestaurants
     */
    omit?: RateRestaurantsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RateRestaurantsInclude<ExtArgs> | null
    /**
     * Filter, which RateRestaurants to fetch.
     */
    where: RateRestaurantsWhereUniqueInput
  }

  /**
   * RateRestaurants findUniqueOrThrow
   */
  export type RateRestaurantsFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RateRestaurants
     */
    select?: RateRestaurantsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RateRestaurants
     */
    omit?: RateRestaurantsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RateRestaurantsInclude<ExtArgs> | null
    /**
     * Filter, which RateRestaurants to fetch.
     */
    where: RateRestaurantsWhereUniqueInput
  }

  /**
   * RateRestaurants findFirst
   */
  export type RateRestaurantsFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RateRestaurants
     */
    select?: RateRestaurantsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RateRestaurants
     */
    omit?: RateRestaurantsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RateRestaurantsInclude<ExtArgs> | null
    /**
     * Filter, which RateRestaurants to fetch.
     */
    where?: RateRestaurantsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RateRestaurants to fetch.
     */
    orderBy?: RateRestaurantsOrderByWithRelationInput | RateRestaurantsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for RateRestaurants.
     */
    cursor?: RateRestaurantsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RateRestaurants from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RateRestaurants.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of RateRestaurants.
     */
    distinct?: RateRestaurantsScalarFieldEnum | RateRestaurantsScalarFieldEnum[]
  }

  /**
   * RateRestaurants findFirstOrThrow
   */
  export type RateRestaurantsFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RateRestaurants
     */
    select?: RateRestaurantsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RateRestaurants
     */
    omit?: RateRestaurantsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RateRestaurantsInclude<ExtArgs> | null
    /**
     * Filter, which RateRestaurants to fetch.
     */
    where?: RateRestaurantsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RateRestaurants to fetch.
     */
    orderBy?: RateRestaurantsOrderByWithRelationInput | RateRestaurantsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for RateRestaurants.
     */
    cursor?: RateRestaurantsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RateRestaurants from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RateRestaurants.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of RateRestaurants.
     */
    distinct?: RateRestaurantsScalarFieldEnum | RateRestaurantsScalarFieldEnum[]
  }

  /**
   * RateRestaurants findMany
   */
  export type RateRestaurantsFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RateRestaurants
     */
    select?: RateRestaurantsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RateRestaurants
     */
    omit?: RateRestaurantsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RateRestaurantsInclude<ExtArgs> | null
    /**
     * Filter, which RateRestaurants to fetch.
     */
    where?: RateRestaurantsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RateRestaurants to fetch.
     */
    orderBy?: RateRestaurantsOrderByWithRelationInput | RateRestaurantsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing RateRestaurants.
     */
    cursor?: RateRestaurantsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RateRestaurants from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RateRestaurants.
     */
    skip?: number
    distinct?: RateRestaurantsScalarFieldEnum | RateRestaurantsScalarFieldEnum[]
  }

  /**
   * RateRestaurants create
   */
  export type RateRestaurantsCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RateRestaurants
     */
    select?: RateRestaurantsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RateRestaurants
     */
    omit?: RateRestaurantsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RateRestaurantsInclude<ExtArgs> | null
    /**
     * The data needed to create a RateRestaurants.
     */
    data: XOR<RateRestaurantsCreateInput, RateRestaurantsUncheckedCreateInput>
  }

  /**
   * RateRestaurants createMany
   */
  export type RateRestaurantsCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many RateRestaurants.
     */
    data: RateRestaurantsCreateManyInput | RateRestaurantsCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * RateRestaurants update
   */
  export type RateRestaurantsUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RateRestaurants
     */
    select?: RateRestaurantsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RateRestaurants
     */
    omit?: RateRestaurantsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RateRestaurantsInclude<ExtArgs> | null
    /**
     * The data needed to update a RateRestaurants.
     */
    data: XOR<RateRestaurantsUpdateInput, RateRestaurantsUncheckedUpdateInput>
    /**
     * Choose, which RateRestaurants to update.
     */
    where: RateRestaurantsWhereUniqueInput
  }

  /**
   * RateRestaurants updateMany
   */
  export type RateRestaurantsUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update RateRestaurants.
     */
    data: XOR<RateRestaurantsUpdateManyMutationInput, RateRestaurantsUncheckedUpdateManyInput>
    /**
     * Filter which RateRestaurants to update
     */
    where?: RateRestaurantsWhereInput
    /**
     * Limit how many RateRestaurants to update.
     */
    limit?: number
  }

  /**
   * RateRestaurants upsert
   */
  export type RateRestaurantsUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RateRestaurants
     */
    select?: RateRestaurantsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RateRestaurants
     */
    omit?: RateRestaurantsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RateRestaurantsInclude<ExtArgs> | null
    /**
     * The filter to search for the RateRestaurants to update in case it exists.
     */
    where: RateRestaurantsWhereUniqueInput
    /**
     * In case the RateRestaurants found by the `where` argument doesn't exist, create a new RateRestaurants with this data.
     */
    create: XOR<RateRestaurantsCreateInput, RateRestaurantsUncheckedCreateInput>
    /**
     * In case the RateRestaurants was found with the provided `where` argument, update it with this data.
     */
    update: XOR<RateRestaurantsUpdateInput, RateRestaurantsUncheckedUpdateInput>
  }

  /**
   * RateRestaurants delete
   */
  export type RateRestaurantsDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RateRestaurants
     */
    select?: RateRestaurantsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RateRestaurants
     */
    omit?: RateRestaurantsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RateRestaurantsInclude<ExtArgs> | null
    /**
     * Filter which RateRestaurants to delete.
     */
    where: RateRestaurantsWhereUniqueInput
  }

  /**
   * RateRestaurants deleteMany
   */
  export type RateRestaurantsDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which RateRestaurants to delete
     */
    where?: RateRestaurantsWhereInput
    /**
     * Limit how many RateRestaurants to delete.
     */
    limit?: number
  }

  /**
   * RateRestaurants without action
   */
  export type RateRestaurantsDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RateRestaurants
     */
    select?: RateRestaurantsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RateRestaurants
     */
    omit?: RateRestaurantsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RateRestaurantsInclude<ExtArgs> | null
  }


  /**
   * Model Restaurants
   */

  export type AggregateRestaurants = {
    _count: RestaurantsCountAggregateOutputType | null
    _avg: RestaurantsAvgAggregateOutputType | null
    _sum: RestaurantsSumAggregateOutputType | null
    _min: RestaurantsMinAggregateOutputType | null
    _max: RestaurantsMaxAggregateOutputType | null
  }

  export type RestaurantsAvgAggregateOutputType = {
    id: number | null
    deletedBy: number | null
  }

  export type RestaurantsSumAggregateOutputType = {
    id: number | null
    deletedBy: number | null
  }

  export type RestaurantsMinAggregateOutputType = {
    id: number | null
    resName: string | null
    image: string | null
    description: string | null
    deletedBy: number | null
    isDeleted: boolean | null
    deletedAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type RestaurantsMaxAggregateOutputType = {
    id: number | null
    resName: string | null
    image: string | null
    description: string | null
    deletedBy: number | null
    isDeleted: boolean | null
    deletedAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type RestaurantsCountAggregateOutputType = {
    id: number
    resName: number
    image: number
    description: number
    deletedBy: number
    isDeleted: number
    deletedAt: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type RestaurantsAvgAggregateInputType = {
    id?: true
    deletedBy?: true
  }

  export type RestaurantsSumAggregateInputType = {
    id?: true
    deletedBy?: true
  }

  export type RestaurantsMinAggregateInputType = {
    id?: true
    resName?: true
    image?: true
    description?: true
    deletedBy?: true
    isDeleted?: true
    deletedAt?: true
    createdAt?: true
    updatedAt?: true
  }

  export type RestaurantsMaxAggregateInputType = {
    id?: true
    resName?: true
    image?: true
    description?: true
    deletedBy?: true
    isDeleted?: true
    deletedAt?: true
    createdAt?: true
    updatedAt?: true
  }

  export type RestaurantsCountAggregateInputType = {
    id?: true
    resName?: true
    image?: true
    description?: true
    deletedBy?: true
    isDeleted?: true
    deletedAt?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type RestaurantsAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Restaurants to aggregate.
     */
    where?: RestaurantsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Restaurants to fetch.
     */
    orderBy?: RestaurantsOrderByWithRelationInput | RestaurantsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: RestaurantsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Restaurants from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Restaurants.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Restaurants
    **/
    _count?: true | RestaurantsCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: RestaurantsAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: RestaurantsSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: RestaurantsMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: RestaurantsMaxAggregateInputType
  }

  export type GetRestaurantsAggregateType<T extends RestaurantsAggregateArgs> = {
        [P in keyof T & keyof AggregateRestaurants]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateRestaurants[P]>
      : GetScalarType<T[P], AggregateRestaurants[P]>
  }




  export type RestaurantsGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RestaurantsWhereInput
    orderBy?: RestaurantsOrderByWithAggregationInput | RestaurantsOrderByWithAggregationInput[]
    by: RestaurantsScalarFieldEnum[] | RestaurantsScalarFieldEnum
    having?: RestaurantsScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: RestaurantsCountAggregateInputType | true
    _avg?: RestaurantsAvgAggregateInputType
    _sum?: RestaurantsSumAggregateInputType
    _min?: RestaurantsMinAggregateInputType
    _max?: RestaurantsMaxAggregateInputType
  }

  export type RestaurantsGroupByOutputType = {
    id: number
    resName: string | null
    image: string | null
    description: string | null
    deletedBy: number
    isDeleted: boolean
    deletedAt: Date
    createdAt: Date
    updatedAt: Date
    _count: RestaurantsCountAggregateOutputType | null
    _avg: RestaurantsAvgAggregateOutputType | null
    _sum: RestaurantsSumAggregateOutputType | null
    _min: RestaurantsMinAggregateOutputType | null
    _max: RestaurantsMaxAggregateOutputType | null
  }

  type GetRestaurantsGroupByPayload<T extends RestaurantsGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<RestaurantsGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof RestaurantsGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], RestaurantsGroupByOutputType[P]>
            : GetScalarType<T[P], RestaurantsGroupByOutputType[P]>
        }
      >
    >


  export type RestaurantsSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    resName?: boolean
    image?: boolean
    description?: boolean
    deletedBy?: boolean
    isDeleted?: boolean
    deletedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    LikeRestaurants?: boolean | Restaurants$LikeRestaurantsArgs<ExtArgs>
    RateRestaurants?: boolean | Restaurants$RateRestaurantsArgs<ExtArgs>
    _count?: boolean | RestaurantsCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["restaurants"]>



  export type RestaurantsSelectScalar = {
    id?: boolean
    resName?: boolean
    image?: boolean
    description?: boolean
    deletedBy?: boolean
    isDeleted?: boolean
    deletedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type RestaurantsOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "resName" | "image" | "description" | "deletedBy" | "isDeleted" | "deletedAt" | "createdAt" | "updatedAt", ExtArgs["result"]["restaurants"]>
  export type RestaurantsInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    LikeRestaurants?: boolean | Restaurants$LikeRestaurantsArgs<ExtArgs>
    RateRestaurants?: boolean | Restaurants$RateRestaurantsArgs<ExtArgs>
    _count?: boolean | RestaurantsCountOutputTypeDefaultArgs<ExtArgs>
  }

  export type $RestaurantsPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Restaurants"
    objects: {
      LikeRestaurants: Prisma.$LikeRestaurantsPayload<ExtArgs>[]
      RateRestaurants: Prisma.$RateRestaurantsPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      resName: string | null
      image: string | null
      description: string | null
      deletedBy: number
      isDeleted: boolean
      deletedAt: Date
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["restaurants"]>
    composites: {}
  }

  type RestaurantsGetPayload<S extends boolean | null | undefined | RestaurantsDefaultArgs> = $Result.GetResult<Prisma.$RestaurantsPayload, S>

  type RestaurantsCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<RestaurantsFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: RestaurantsCountAggregateInputType | true
    }

  export interface RestaurantsDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Restaurants'], meta: { name: 'Restaurants' } }
    /**
     * Find zero or one Restaurants that matches the filter.
     * @param {RestaurantsFindUniqueArgs} args - Arguments to find a Restaurants
     * @example
     * // Get one Restaurants
     * const restaurants = await prisma.restaurants.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends RestaurantsFindUniqueArgs>(args: SelectSubset<T, RestaurantsFindUniqueArgs<ExtArgs>>): Prisma__RestaurantsClient<$Result.GetResult<Prisma.$RestaurantsPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Restaurants that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {RestaurantsFindUniqueOrThrowArgs} args - Arguments to find a Restaurants
     * @example
     * // Get one Restaurants
     * const restaurants = await prisma.restaurants.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends RestaurantsFindUniqueOrThrowArgs>(args: SelectSubset<T, RestaurantsFindUniqueOrThrowArgs<ExtArgs>>): Prisma__RestaurantsClient<$Result.GetResult<Prisma.$RestaurantsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Restaurants that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RestaurantsFindFirstArgs} args - Arguments to find a Restaurants
     * @example
     * // Get one Restaurants
     * const restaurants = await prisma.restaurants.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends RestaurantsFindFirstArgs>(args?: SelectSubset<T, RestaurantsFindFirstArgs<ExtArgs>>): Prisma__RestaurantsClient<$Result.GetResult<Prisma.$RestaurantsPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Restaurants that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RestaurantsFindFirstOrThrowArgs} args - Arguments to find a Restaurants
     * @example
     * // Get one Restaurants
     * const restaurants = await prisma.restaurants.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends RestaurantsFindFirstOrThrowArgs>(args?: SelectSubset<T, RestaurantsFindFirstOrThrowArgs<ExtArgs>>): Prisma__RestaurantsClient<$Result.GetResult<Prisma.$RestaurantsPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Restaurants that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RestaurantsFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Restaurants
     * const restaurants = await prisma.restaurants.findMany()
     * 
     * // Get first 10 Restaurants
     * const restaurants = await prisma.restaurants.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const restaurantsWithIdOnly = await prisma.restaurants.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends RestaurantsFindManyArgs>(args?: SelectSubset<T, RestaurantsFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RestaurantsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Restaurants.
     * @param {RestaurantsCreateArgs} args - Arguments to create a Restaurants.
     * @example
     * // Create one Restaurants
     * const Restaurants = await prisma.restaurants.create({
     *   data: {
     *     // ... data to create a Restaurants
     *   }
     * })
     * 
     */
    create<T extends RestaurantsCreateArgs>(args: SelectSubset<T, RestaurantsCreateArgs<ExtArgs>>): Prisma__RestaurantsClient<$Result.GetResult<Prisma.$RestaurantsPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Restaurants.
     * @param {RestaurantsCreateManyArgs} args - Arguments to create many Restaurants.
     * @example
     * // Create many Restaurants
     * const restaurants = await prisma.restaurants.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends RestaurantsCreateManyArgs>(args?: SelectSubset<T, RestaurantsCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Restaurants.
     * @param {RestaurantsDeleteArgs} args - Arguments to delete one Restaurants.
     * @example
     * // Delete one Restaurants
     * const Restaurants = await prisma.restaurants.delete({
     *   where: {
     *     // ... filter to delete one Restaurants
     *   }
     * })
     * 
     */
    delete<T extends RestaurantsDeleteArgs>(args: SelectSubset<T, RestaurantsDeleteArgs<ExtArgs>>): Prisma__RestaurantsClient<$Result.GetResult<Prisma.$RestaurantsPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Restaurants.
     * @param {RestaurantsUpdateArgs} args - Arguments to update one Restaurants.
     * @example
     * // Update one Restaurants
     * const restaurants = await prisma.restaurants.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends RestaurantsUpdateArgs>(args: SelectSubset<T, RestaurantsUpdateArgs<ExtArgs>>): Prisma__RestaurantsClient<$Result.GetResult<Prisma.$RestaurantsPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Restaurants.
     * @param {RestaurantsDeleteManyArgs} args - Arguments to filter Restaurants to delete.
     * @example
     * // Delete a few Restaurants
     * const { count } = await prisma.restaurants.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends RestaurantsDeleteManyArgs>(args?: SelectSubset<T, RestaurantsDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Restaurants.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RestaurantsUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Restaurants
     * const restaurants = await prisma.restaurants.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends RestaurantsUpdateManyArgs>(args: SelectSubset<T, RestaurantsUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Restaurants.
     * @param {RestaurantsUpsertArgs} args - Arguments to update or create a Restaurants.
     * @example
     * // Update or create a Restaurants
     * const restaurants = await prisma.restaurants.upsert({
     *   create: {
     *     // ... data to create a Restaurants
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Restaurants we want to update
     *   }
     * })
     */
    upsert<T extends RestaurantsUpsertArgs>(args: SelectSubset<T, RestaurantsUpsertArgs<ExtArgs>>): Prisma__RestaurantsClient<$Result.GetResult<Prisma.$RestaurantsPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Restaurants.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RestaurantsCountArgs} args - Arguments to filter Restaurants to count.
     * @example
     * // Count the number of Restaurants
     * const count = await prisma.restaurants.count({
     *   where: {
     *     // ... the filter for the Restaurants we want to count
     *   }
     * })
    **/
    count<T extends RestaurantsCountArgs>(
      args?: Subset<T, RestaurantsCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], RestaurantsCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Restaurants.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RestaurantsAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends RestaurantsAggregateArgs>(args: Subset<T, RestaurantsAggregateArgs>): Prisma.PrismaPromise<GetRestaurantsAggregateType<T>>

    /**
     * Group by Restaurants.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RestaurantsGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends RestaurantsGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: RestaurantsGroupByArgs['orderBy'] }
        : { orderBy?: RestaurantsGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, RestaurantsGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetRestaurantsGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Restaurants model
   */
  readonly fields: RestaurantsFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Restaurants.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__RestaurantsClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    LikeRestaurants<T extends Restaurants$LikeRestaurantsArgs<ExtArgs> = {}>(args?: Subset<T, Restaurants$LikeRestaurantsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$LikeRestaurantsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    RateRestaurants<T extends Restaurants$RateRestaurantsArgs<ExtArgs> = {}>(args?: Subset<T, Restaurants$RateRestaurantsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RateRestaurantsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Restaurants model
   */
  interface RestaurantsFieldRefs {
    readonly id: FieldRef<"Restaurants", 'Int'>
    readonly resName: FieldRef<"Restaurants", 'String'>
    readonly image: FieldRef<"Restaurants", 'String'>
    readonly description: FieldRef<"Restaurants", 'String'>
    readonly deletedBy: FieldRef<"Restaurants", 'Int'>
    readonly isDeleted: FieldRef<"Restaurants", 'Boolean'>
    readonly deletedAt: FieldRef<"Restaurants", 'DateTime'>
    readonly createdAt: FieldRef<"Restaurants", 'DateTime'>
    readonly updatedAt: FieldRef<"Restaurants", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Restaurants findUnique
   */
  export type RestaurantsFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Restaurants
     */
    select?: RestaurantsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Restaurants
     */
    omit?: RestaurantsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RestaurantsInclude<ExtArgs> | null
    /**
     * Filter, which Restaurants to fetch.
     */
    where: RestaurantsWhereUniqueInput
  }

  /**
   * Restaurants findUniqueOrThrow
   */
  export type RestaurantsFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Restaurants
     */
    select?: RestaurantsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Restaurants
     */
    omit?: RestaurantsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RestaurantsInclude<ExtArgs> | null
    /**
     * Filter, which Restaurants to fetch.
     */
    where: RestaurantsWhereUniqueInput
  }

  /**
   * Restaurants findFirst
   */
  export type RestaurantsFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Restaurants
     */
    select?: RestaurantsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Restaurants
     */
    omit?: RestaurantsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RestaurantsInclude<ExtArgs> | null
    /**
     * Filter, which Restaurants to fetch.
     */
    where?: RestaurantsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Restaurants to fetch.
     */
    orderBy?: RestaurantsOrderByWithRelationInput | RestaurantsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Restaurants.
     */
    cursor?: RestaurantsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Restaurants from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Restaurants.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Restaurants.
     */
    distinct?: RestaurantsScalarFieldEnum | RestaurantsScalarFieldEnum[]
  }

  /**
   * Restaurants findFirstOrThrow
   */
  export type RestaurantsFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Restaurants
     */
    select?: RestaurantsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Restaurants
     */
    omit?: RestaurantsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RestaurantsInclude<ExtArgs> | null
    /**
     * Filter, which Restaurants to fetch.
     */
    where?: RestaurantsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Restaurants to fetch.
     */
    orderBy?: RestaurantsOrderByWithRelationInput | RestaurantsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Restaurants.
     */
    cursor?: RestaurantsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Restaurants from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Restaurants.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Restaurants.
     */
    distinct?: RestaurantsScalarFieldEnum | RestaurantsScalarFieldEnum[]
  }

  /**
   * Restaurants findMany
   */
  export type RestaurantsFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Restaurants
     */
    select?: RestaurantsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Restaurants
     */
    omit?: RestaurantsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RestaurantsInclude<ExtArgs> | null
    /**
     * Filter, which Restaurants to fetch.
     */
    where?: RestaurantsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Restaurants to fetch.
     */
    orderBy?: RestaurantsOrderByWithRelationInput | RestaurantsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Restaurants.
     */
    cursor?: RestaurantsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Restaurants from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Restaurants.
     */
    skip?: number
    distinct?: RestaurantsScalarFieldEnum | RestaurantsScalarFieldEnum[]
  }

  /**
   * Restaurants create
   */
  export type RestaurantsCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Restaurants
     */
    select?: RestaurantsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Restaurants
     */
    omit?: RestaurantsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RestaurantsInclude<ExtArgs> | null
    /**
     * The data needed to create a Restaurants.
     */
    data?: XOR<RestaurantsCreateInput, RestaurantsUncheckedCreateInput>
  }

  /**
   * Restaurants createMany
   */
  export type RestaurantsCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Restaurants.
     */
    data: RestaurantsCreateManyInput | RestaurantsCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Restaurants update
   */
  export type RestaurantsUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Restaurants
     */
    select?: RestaurantsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Restaurants
     */
    omit?: RestaurantsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RestaurantsInclude<ExtArgs> | null
    /**
     * The data needed to update a Restaurants.
     */
    data: XOR<RestaurantsUpdateInput, RestaurantsUncheckedUpdateInput>
    /**
     * Choose, which Restaurants to update.
     */
    where: RestaurantsWhereUniqueInput
  }

  /**
   * Restaurants updateMany
   */
  export type RestaurantsUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Restaurants.
     */
    data: XOR<RestaurantsUpdateManyMutationInput, RestaurantsUncheckedUpdateManyInput>
    /**
     * Filter which Restaurants to update
     */
    where?: RestaurantsWhereInput
    /**
     * Limit how many Restaurants to update.
     */
    limit?: number
  }

  /**
   * Restaurants upsert
   */
  export type RestaurantsUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Restaurants
     */
    select?: RestaurantsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Restaurants
     */
    omit?: RestaurantsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RestaurantsInclude<ExtArgs> | null
    /**
     * The filter to search for the Restaurants to update in case it exists.
     */
    where: RestaurantsWhereUniqueInput
    /**
     * In case the Restaurants found by the `where` argument doesn't exist, create a new Restaurants with this data.
     */
    create: XOR<RestaurantsCreateInput, RestaurantsUncheckedCreateInput>
    /**
     * In case the Restaurants was found with the provided `where` argument, update it with this data.
     */
    update: XOR<RestaurantsUpdateInput, RestaurantsUncheckedUpdateInput>
  }

  /**
   * Restaurants delete
   */
  export type RestaurantsDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Restaurants
     */
    select?: RestaurantsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Restaurants
     */
    omit?: RestaurantsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RestaurantsInclude<ExtArgs> | null
    /**
     * Filter which Restaurants to delete.
     */
    where: RestaurantsWhereUniqueInput
  }

  /**
   * Restaurants deleteMany
   */
  export type RestaurantsDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Restaurants to delete
     */
    where?: RestaurantsWhereInput
    /**
     * Limit how many Restaurants to delete.
     */
    limit?: number
  }

  /**
   * Restaurants.LikeRestaurants
   */
  export type Restaurants$LikeRestaurantsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LikeRestaurants
     */
    select?: LikeRestaurantsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LikeRestaurants
     */
    omit?: LikeRestaurantsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LikeRestaurantsInclude<ExtArgs> | null
    where?: LikeRestaurantsWhereInput
    orderBy?: LikeRestaurantsOrderByWithRelationInput | LikeRestaurantsOrderByWithRelationInput[]
    cursor?: LikeRestaurantsWhereUniqueInput
    take?: number
    skip?: number
    distinct?: LikeRestaurantsScalarFieldEnum | LikeRestaurantsScalarFieldEnum[]
  }

  /**
   * Restaurants.RateRestaurants
   */
  export type Restaurants$RateRestaurantsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RateRestaurants
     */
    select?: RateRestaurantsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RateRestaurants
     */
    omit?: RateRestaurantsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RateRestaurantsInclude<ExtArgs> | null
    where?: RateRestaurantsWhereInput
    orderBy?: RateRestaurantsOrderByWithRelationInput | RateRestaurantsOrderByWithRelationInput[]
    cursor?: RateRestaurantsWhereUniqueInput
    take?: number
    skip?: number
    distinct?: RateRestaurantsScalarFieldEnum | RateRestaurantsScalarFieldEnum[]
  }

  /**
   * Restaurants without action
   */
  export type RestaurantsDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Restaurants
     */
    select?: RestaurantsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Restaurants
     */
    omit?: RestaurantsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RestaurantsInclude<ExtArgs> | null
  }


  /**
   * Model SubFoods
   */

  export type AggregateSubFoods = {
    _count: SubFoodsCountAggregateOutputType | null
    _avg: SubFoodsAvgAggregateOutputType | null
    _sum: SubFoodsSumAggregateOutputType | null
    _min: SubFoodsMinAggregateOutputType | null
    _max: SubFoodsMaxAggregateOutputType | null
  }

  export type SubFoodsAvgAggregateOutputType = {
    id: number | null
    subPrice: number | null
    foodId: number | null
    deletedBy: number | null
  }

  export type SubFoodsSumAggregateOutputType = {
    id: number | null
    subPrice: number | null
    foodId: number | null
    deletedBy: number | null
  }

  export type SubFoodsMinAggregateOutputType = {
    id: number | null
    subName: string | null
    subPrice: number | null
    foodId: number | null
    deletedBy: number | null
    isDeleted: boolean | null
    deletedAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type SubFoodsMaxAggregateOutputType = {
    id: number | null
    subName: string | null
    subPrice: number | null
    foodId: number | null
    deletedBy: number | null
    isDeleted: boolean | null
    deletedAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type SubFoodsCountAggregateOutputType = {
    id: number
    subName: number
    subPrice: number
    foodId: number
    deletedBy: number
    isDeleted: number
    deletedAt: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type SubFoodsAvgAggregateInputType = {
    id?: true
    subPrice?: true
    foodId?: true
    deletedBy?: true
  }

  export type SubFoodsSumAggregateInputType = {
    id?: true
    subPrice?: true
    foodId?: true
    deletedBy?: true
  }

  export type SubFoodsMinAggregateInputType = {
    id?: true
    subName?: true
    subPrice?: true
    foodId?: true
    deletedBy?: true
    isDeleted?: true
    deletedAt?: true
    createdAt?: true
    updatedAt?: true
  }

  export type SubFoodsMaxAggregateInputType = {
    id?: true
    subName?: true
    subPrice?: true
    foodId?: true
    deletedBy?: true
    isDeleted?: true
    deletedAt?: true
    createdAt?: true
    updatedAt?: true
  }

  export type SubFoodsCountAggregateInputType = {
    id?: true
    subName?: true
    subPrice?: true
    foodId?: true
    deletedBy?: true
    isDeleted?: true
    deletedAt?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type SubFoodsAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which SubFoods to aggregate.
     */
    where?: SubFoodsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SubFoods to fetch.
     */
    orderBy?: SubFoodsOrderByWithRelationInput | SubFoodsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: SubFoodsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SubFoods from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SubFoods.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned SubFoods
    **/
    _count?: true | SubFoodsCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: SubFoodsAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: SubFoodsSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: SubFoodsMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: SubFoodsMaxAggregateInputType
  }

  export type GetSubFoodsAggregateType<T extends SubFoodsAggregateArgs> = {
        [P in keyof T & keyof AggregateSubFoods]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateSubFoods[P]>
      : GetScalarType<T[P], AggregateSubFoods[P]>
  }




  export type SubFoodsGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SubFoodsWhereInput
    orderBy?: SubFoodsOrderByWithAggregationInput | SubFoodsOrderByWithAggregationInput[]
    by: SubFoodsScalarFieldEnum[] | SubFoodsScalarFieldEnum
    having?: SubFoodsScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: SubFoodsCountAggregateInputType | true
    _avg?: SubFoodsAvgAggregateInputType
    _sum?: SubFoodsSumAggregateInputType
    _min?: SubFoodsMinAggregateInputType
    _max?: SubFoodsMaxAggregateInputType
  }

  export type SubFoodsGroupByOutputType = {
    id: number
    subName: string | null
    subPrice: number | null
    foodId: number | null
    deletedBy: number
    isDeleted: boolean
    deletedAt: Date
    createdAt: Date
    updatedAt: Date
    _count: SubFoodsCountAggregateOutputType | null
    _avg: SubFoodsAvgAggregateOutputType | null
    _sum: SubFoodsSumAggregateOutputType | null
    _min: SubFoodsMinAggregateOutputType | null
    _max: SubFoodsMaxAggregateOutputType | null
  }

  type GetSubFoodsGroupByPayload<T extends SubFoodsGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<SubFoodsGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof SubFoodsGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], SubFoodsGroupByOutputType[P]>
            : GetScalarType<T[P], SubFoodsGroupByOutputType[P]>
        }
      >
    >


  export type SubFoodsSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    subName?: boolean
    subPrice?: boolean
    foodId?: boolean
    deletedBy?: boolean
    isDeleted?: boolean
    deletedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    Foods?: boolean | SubFoods$FoodsArgs<ExtArgs>
  }, ExtArgs["result"]["subFoods"]>



  export type SubFoodsSelectScalar = {
    id?: boolean
    subName?: boolean
    subPrice?: boolean
    foodId?: boolean
    deletedBy?: boolean
    isDeleted?: boolean
    deletedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type SubFoodsOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "subName" | "subPrice" | "foodId" | "deletedBy" | "isDeleted" | "deletedAt" | "createdAt" | "updatedAt", ExtArgs["result"]["subFoods"]>
  export type SubFoodsInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    Foods?: boolean | SubFoods$FoodsArgs<ExtArgs>
  }

  export type $SubFoodsPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "SubFoods"
    objects: {
      Foods: Prisma.$FoodsPayload<ExtArgs> | null
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      subName: string | null
      subPrice: number | null
      foodId: number | null
      deletedBy: number
      isDeleted: boolean
      deletedAt: Date
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["subFoods"]>
    composites: {}
  }

  type SubFoodsGetPayload<S extends boolean | null | undefined | SubFoodsDefaultArgs> = $Result.GetResult<Prisma.$SubFoodsPayload, S>

  type SubFoodsCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<SubFoodsFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: SubFoodsCountAggregateInputType | true
    }

  export interface SubFoodsDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['SubFoods'], meta: { name: 'SubFoods' } }
    /**
     * Find zero or one SubFoods that matches the filter.
     * @param {SubFoodsFindUniqueArgs} args - Arguments to find a SubFoods
     * @example
     * // Get one SubFoods
     * const subFoods = await prisma.subFoods.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends SubFoodsFindUniqueArgs>(args: SelectSubset<T, SubFoodsFindUniqueArgs<ExtArgs>>): Prisma__SubFoodsClient<$Result.GetResult<Prisma.$SubFoodsPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one SubFoods that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {SubFoodsFindUniqueOrThrowArgs} args - Arguments to find a SubFoods
     * @example
     * // Get one SubFoods
     * const subFoods = await prisma.subFoods.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends SubFoodsFindUniqueOrThrowArgs>(args: SelectSubset<T, SubFoodsFindUniqueOrThrowArgs<ExtArgs>>): Prisma__SubFoodsClient<$Result.GetResult<Prisma.$SubFoodsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first SubFoods that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SubFoodsFindFirstArgs} args - Arguments to find a SubFoods
     * @example
     * // Get one SubFoods
     * const subFoods = await prisma.subFoods.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends SubFoodsFindFirstArgs>(args?: SelectSubset<T, SubFoodsFindFirstArgs<ExtArgs>>): Prisma__SubFoodsClient<$Result.GetResult<Prisma.$SubFoodsPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first SubFoods that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SubFoodsFindFirstOrThrowArgs} args - Arguments to find a SubFoods
     * @example
     * // Get one SubFoods
     * const subFoods = await prisma.subFoods.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends SubFoodsFindFirstOrThrowArgs>(args?: SelectSubset<T, SubFoodsFindFirstOrThrowArgs<ExtArgs>>): Prisma__SubFoodsClient<$Result.GetResult<Prisma.$SubFoodsPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more SubFoods that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SubFoodsFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all SubFoods
     * const subFoods = await prisma.subFoods.findMany()
     * 
     * // Get first 10 SubFoods
     * const subFoods = await prisma.subFoods.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const subFoodsWithIdOnly = await prisma.subFoods.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends SubFoodsFindManyArgs>(args?: SelectSubset<T, SubFoodsFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SubFoodsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a SubFoods.
     * @param {SubFoodsCreateArgs} args - Arguments to create a SubFoods.
     * @example
     * // Create one SubFoods
     * const SubFoods = await prisma.subFoods.create({
     *   data: {
     *     // ... data to create a SubFoods
     *   }
     * })
     * 
     */
    create<T extends SubFoodsCreateArgs>(args: SelectSubset<T, SubFoodsCreateArgs<ExtArgs>>): Prisma__SubFoodsClient<$Result.GetResult<Prisma.$SubFoodsPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many SubFoods.
     * @param {SubFoodsCreateManyArgs} args - Arguments to create many SubFoods.
     * @example
     * // Create many SubFoods
     * const subFoods = await prisma.subFoods.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends SubFoodsCreateManyArgs>(args?: SelectSubset<T, SubFoodsCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a SubFoods.
     * @param {SubFoodsDeleteArgs} args - Arguments to delete one SubFoods.
     * @example
     * // Delete one SubFoods
     * const SubFoods = await prisma.subFoods.delete({
     *   where: {
     *     // ... filter to delete one SubFoods
     *   }
     * })
     * 
     */
    delete<T extends SubFoodsDeleteArgs>(args: SelectSubset<T, SubFoodsDeleteArgs<ExtArgs>>): Prisma__SubFoodsClient<$Result.GetResult<Prisma.$SubFoodsPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one SubFoods.
     * @param {SubFoodsUpdateArgs} args - Arguments to update one SubFoods.
     * @example
     * // Update one SubFoods
     * const subFoods = await prisma.subFoods.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends SubFoodsUpdateArgs>(args: SelectSubset<T, SubFoodsUpdateArgs<ExtArgs>>): Prisma__SubFoodsClient<$Result.GetResult<Prisma.$SubFoodsPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more SubFoods.
     * @param {SubFoodsDeleteManyArgs} args - Arguments to filter SubFoods to delete.
     * @example
     * // Delete a few SubFoods
     * const { count } = await prisma.subFoods.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends SubFoodsDeleteManyArgs>(args?: SelectSubset<T, SubFoodsDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more SubFoods.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SubFoodsUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many SubFoods
     * const subFoods = await prisma.subFoods.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends SubFoodsUpdateManyArgs>(args: SelectSubset<T, SubFoodsUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one SubFoods.
     * @param {SubFoodsUpsertArgs} args - Arguments to update or create a SubFoods.
     * @example
     * // Update or create a SubFoods
     * const subFoods = await prisma.subFoods.upsert({
     *   create: {
     *     // ... data to create a SubFoods
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the SubFoods we want to update
     *   }
     * })
     */
    upsert<T extends SubFoodsUpsertArgs>(args: SelectSubset<T, SubFoodsUpsertArgs<ExtArgs>>): Prisma__SubFoodsClient<$Result.GetResult<Prisma.$SubFoodsPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of SubFoods.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SubFoodsCountArgs} args - Arguments to filter SubFoods to count.
     * @example
     * // Count the number of SubFoods
     * const count = await prisma.subFoods.count({
     *   where: {
     *     // ... the filter for the SubFoods we want to count
     *   }
     * })
    **/
    count<T extends SubFoodsCountArgs>(
      args?: Subset<T, SubFoodsCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], SubFoodsCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a SubFoods.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SubFoodsAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends SubFoodsAggregateArgs>(args: Subset<T, SubFoodsAggregateArgs>): Prisma.PrismaPromise<GetSubFoodsAggregateType<T>>

    /**
     * Group by SubFoods.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SubFoodsGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends SubFoodsGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: SubFoodsGroupByArgs['orderBy'] }
        : { orderBy?: SubFoodsGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, SubFoodsGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSubFoodsGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the SubFoods model
   */
  readonly fields: SubFoodsFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for SubFoods.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__SubFoodsClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    Foods<T extends SubFoods$FoodsArgs<ExtArgs> = {}>(args?: Subset<T, SubFoods$FoodsArgs<ExtArgs>>): Prisma__FoodsClient<$Result.GetResult<Prisma.$FoodsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the SubFoods model
   */
  interface SubFoodsFieldRefs {
    readonly id: FieldRef<"SubFoods", 'Int'>
    readonly subName: FieldRef<"SubFoods", 'String'>
    readonly subPrice: FieldRef<"SubFoods", 'Float'>
    readonly foodId: FieldRef<"SubFoods", 'Int'>
    readonly deletedBy: FieldRef<"SubFoods", 'Int'>
    readonly isDeleted: FieldRef<"SubFoods", 'Boolean'>
    readonly deletedAt: FieldRef<"SubFoods", 'DateTime'>
    readonly createdAt: FieldRef<"SubFoods", 'DateTime'>
    readonly updatedAt: FieldRef<"SubFoods", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * SubFoods findUnique
   */
  export type SubFoodsFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SubFoods
     */
    select?: SubFoodsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SubFoods
     */
    omit?: SubFoodsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SubFoodsInclude<ExtArgs> | null
    /**
     * Filter, which SubFoods to fetch.
     */
    where: SubFoodsWhereUniqueInput
  }

  /**
   * SubFoods findUniqueOrThrow
   */
  export type SubFoodsFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SubFoods
     */
    select?: SubFoodsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SubFoods
     */
    omit?: SubFoodsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SubFoodsInclude<ExtArgs> | null
    /**
     * Filter, which SubFoods to fetch.
     */
    where: SubFoodsWhereUniqueInput
  }

  /**
   * SubFoods findFirst
   */
  export type SubFoodsFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SubFoods
     */
    select?: SubFoodsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SubFoods
     */
    omit?: SubFoodsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SubFoodsInclude<ExtArgs> | null
    /**
     * Filter, which SubFoods to fetch.
     */
    where?: SubFoodsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SubFoods to fetch.
     */
    orderBy?: SubFoodsOrderByWithRelationInput | SubFoodsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for SubFoods.
     */
    cursor?: SubFoodsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SubFoods from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SubFoods.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of SubFoods.
     */
    distinct?: SubFoodsScalarFieldEnum | SubFoodsScalarFieldEnum[]
  }

  /**
   * SubFoods findFirstOrThrow
   */
  export type SubFoodsFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SubFoods
     */
    select?: SubFoodsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SubFoods
     */
    omit?: SubFoodsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SubFoodsInclude<ExtArgs> | null
    /**
     * Filter, which SubFoods to fetch.
     */
    where?: SubFoodsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SubFoods to fetch.
     */
    orderBy?: SubFoodsOrderByWithRelationInput | SubFoodsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for SubFoods.
     */
    cursor?: SubFoodsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SubFoods from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SubFoods.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of SubFoods.
     */
    distinct?: SubFoodsScalarFieldEnum | SubFoodsScalarFieldEnum[]
  }

  /**
   * SubFoods findMany
   */
  export type SubFoodsFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SubFoods
     */
    select?: SubFoodsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SubFoods
     */
    omit?: SubFoodsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SubFoodsInclude<ExtArgs> | null
    /**
     * Filter, which SubFoods to fetch.
     */
    where?: SubFoodsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SubFoods to fetch.
     */
    orderBy?: SubFoodsOrderByWithRelationInput | SubFoodsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing SubFoods.
     */
    cursor?: SubFoodsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SubFoods from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SubFoods.
     */
    skip?: number
    distinct?: SubFoodsScalarFieldEnum | SubFoodsScalarFieldEnum[]
  }

  /**
   * SubFoods create
   */
  export type SubFoodsCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SubFoods
     */
    select?: SubFoodsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SubFoods
     */
    omit?: SubFoodsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SubFoodsInclude<ExtArgs> | null
    /**
     * The data needed to create a SubFoods.
     */
    data?: XOR<SubFoodsCreateInput, SubFoodsUncheckedCreateInput>
  }

  /**
   * SubFoods createMany
   */
  export type SubFoodsCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many SubFoods.
     */
    data: SubFoodsCreateManyInput | SubFoodsCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * SubFoods update
   */
  export type SubFoodsUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SubFoods
     */
    select?: SubFoodsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SubFoods
     */
    omit?: SubFoodsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SubFoodsInclude<ExtArgs> | null
    /**
     * The data needed to update a SubFoods.
     */
    data: XOR<SubFoodsUpdateInput, SubFoodsUncheckedUpdateInput>
    /**
     * Choose, which SubFoods to update.
     */
    where: SubFoodsWhereUniqueInput
  }

  /**
   * SubFoods updateMany
   */
  export type SubFoodsUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update SubFoods.
     */
    data: XOR<SubFoodsUpdateManyMutationInput, SubFoodsUncheckedUpdateManyInput>
    /**
     * Filter which SubFoods to update
     */
    where?: SubFoodsWhereInput
    /**
     * Limit how many SubFoods to update.
     */
    limit?: number
  }

  /**
   * SubFoods upsert
   */
  export type SubFoodsUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SubFoods
     */
    select?: SubFoodsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SubFoods
     */
    omit?: SubFoodsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SubFoodsInclude<ExtArgs> | null
    /**
     * The filter to search for the SubFoods to update in case it exists.
     */
    where: SubFoodsWhereUniqueInput
    /**
     * In case the SubFoods found by the `where` argument doesn't exist, create a new SubFoods with this data.
     */
    create: XOR<SubFoodsCreateInput, SubFoodsUncheckedCreateInput>
    /**
     * In case the SubFoods was found with the provided `where` argument, update it with this data.
     */
    update: XOR<SubFoodsUpdateInput, SubFoodsUncheckedUpdateInput>
  }

  /**
   * SubFoods delete
   */
  export type SubFoodsDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SubFoods
     */
    select?: SubFoodsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SubFoods
     */
    omit?: SubFoodsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SubFoodsInclude<ExtArgs> | null
    /**
     * Filter which SubFoods to delete.
     */
    where: SubFoodsWhereUniqueInput
  }

  /**
   * SubFoods deleteMany
   */
  export type SubFoodsDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which SubFoods to delete
     */
    where?: SubFoodsWhereInput
    /**
     * Limit how many SubFoods to delete.
     */
    limit?: number
  }

  /**
   * SubFoods.Foods
   */
  export type SubFoods$FoodsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Foods
     */
    select?: FoodsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Foods
     */
    omit?: FoodsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FoodsInclude<ExtArgs> | null
    where?: FoodsWhereInput
  }

  /**
   * SubFoods without action
   */
  export type SubFoodsDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SubFoods
     */
    select?: SubFoodsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SubFoods
     */
    omit?: SubFoodsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SubFoodsInclude<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const UsersScalarFieldEnum: {
    id: 'id',
    fullName: 'fullName',
    email: 'email',
    password: 'password',
    deletedBy: 'deletedBy',
    isDeleted: 'isDeleted',
    deletedAt: 'deletedAt',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type UsersScalarFieldEnum = (typeof UsersScalarFieldEnum)[keyof typeof UsersScalarFieldEnum]


  export const FoodTypesScalarFieldEnum: {
    id: 'id',
    typeName: 'typeName',
    deletedBy: 'deletedBy',
    isDeleted: 'isDeleted',
    deletedAt: 'deletedAt',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type FoodTypesScalarFieldEnum = (typeof FoodTypesScalarFieldEnum)[keyof typeof FoodTypesScalarFieldEnum]


  export const FoodsScalarFieldEnum: {
    id: 'id',
    foodName: 'foodName',
    image: 'image',
    price: 'price',
    description: 'description',
    typeId: 'typeId',
    deletedBy: 'deletedBy',
    isDeleted: 'isDeleted',
    deletedAt: 'deletedAt',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type FoodsScalarFieldEnum = (typeof FoodsScalarFieldEnum)[keyof typeof FoodsScalarFieldEnum]


  export const LikeRestaurantsScalarFieldEnum: {
    userId: 'userId',
    resId: 'resId',
    dateLike: 'dateLike'
  };

  export type LikeRestaurantsScalarFieldEnum = (typeof LikeRestaurantsScalarFieldEnum)[keyof typeof LikeRestaurantsScalarFieldEnum]


  export const OrdersScalarFieldEnum: {
    id: 'id',
    userId: 'userId',
    foodId: 'foodId',
    amount: 'amount',
    code: 'code',
    arrSubId: 'arrSubId',
    deletedBy: 'deletedBy',
    isDeleted: 'isDeleted',
    deletedAt: 'deletedAt',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type OrdersScalarFieldEnum = (typeof OrdersScalarFieldEnum)[keyof typeof OrdersScalarFieldEnum]


  export const RateRestaurantsScalarFieldEnum: {
    userId: 'userId',
    resId: 'resId',
    amount: 'amount',
    dateRate: 'dateRate'
  };

  export type RateRestaurantsScalarFieldEnum = (typeof RateRestaurantsScalarFieldEnum)[keyof typeof RateRestaurantsScalarFieldEnum]


  export const RestaurantsScalarFieldEnum: {
    id: 'id',
    resName: 'resName',
    image: 'image',
    description: 'description',
    deletedBy: 'deletedBy',
    isDeleted: 'isDeleted',
    deletedAt: 'deletedAt',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type RestaurantsScalarFieldEnum = (typeof RestaurantsScalarFieldEnum)[keyof typeof RestaurantsScalarFieldEnum]


  export const SubFoodsScalarFieldEnum: {
    id: 'id',
    subName: 'subName',
    subPrice: 'subPrice',
    foodId: 'foodId',
    deletedBy: 'deletedBy',
    isDeleted: 'isDeleted',
    deletedAt: 'deletedAt',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type SubFoodsScalarFieldEnum = (typeof SubFoodsScalarFieldEnum)[keyof typeof SubFoodsScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  export const UsersOrderByRelevanceFieldEnum: {
    fullName: 'fullName',
    email: 'email',
    password: 'password'
  };

  export type UsersOrderByRelevanceFieldEnum = (typeof UsersOrderByRelevanceFieldEnum)[keyof typeof UsersOrderByRelevanceFieldEnum]


  export const FoodTypesOrderByRelevanceFieldEnum: {
    typeName: 'typeName'
  };

  export type FoodTypesOrderByRelevanceFieldEnum = (typeof FoodTypesOrderByRelevanceFieldEnum)[keyof typeof FoodTypesOrderByRelevanceFieldEnum]


  export const FoodsOrderByRelevanceFieldEnum: {
    foodName: 'foodName',
    image: 'image',
    description: 'description'
  };

  export type FoodsOrderByRelevanceFieldEnum = (typeof FoodsOrderByRelevanceFieldEnum)[keyof typeof FoodsOrderByRelevanceFieldEnum]


  export const OrdersOrderByRelevanceFieldEnum: {
    code: 'code',
    arrSubId: 'arrSubId'
  };

  export type OrdersOrderByRelevanceFieldEnum = (typeof OrdersOrderByRelevanceFieldEnum)[keyof typeof OrdersOrderByRelevanceFieldEnum]


  export const RestaurantsOrderByRelevanceFieldEnum: {
    resName: 'resName',
    image: 'image',
    description: 'description'
  };

  export type RestaurantsOrderByRelevanceFieldEnum = (typeof RestaurantsOrderByRelevanceFieldEnum)[keyof typeof RestaurantsOrderByRelevanceFieldEnum]


  export const SubFoodsOrderByRelevanceFieldEnum: {
    subName: 'subName'
  };

  export type SubFoodsOrderByRelevanceFieldEnum = (typeof SubFoodsOrderByRelevanceFieldEnum)[keyof typeof SubFoodsOrderByRelevanceFieldEnum]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'Boolean'
   */
  export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    
  /**
   * Deep Input Types
   */


  export type UsersWhereInput = {
    AND?: UsersWhereInput | UsersWhereInput[]
    OR?: UsersWhereInput[]
    NOT?: UsersWhereInput | UsersWhereInput[]
    id?: IntFilter<"Users"> | number
    fullName?: StringNullableFilter<"Users"> | string | null
    email?: StringNullableFilter<"Users"> | string | null
    password?: StringNullableFilter<"Users"> | string | null
    deletedBy?: IntFilter<"Users"> | number
    isDeleted?: BoolFilter<"Users"> | boolean
    deletedAt?: DateTimeFilter<"Users"> | Date | string
    createdAt?: DateTimeFilter<"Users"> | Date | string
    updatedAt?: DateTimeFilter<"Users"> | Date | string
    LikeRestaurants?: LikeRestaurantsListRelationFilter
    Orders?: OrdersListRelationFilter
    RateRestaurants?: RateRestaurantsListRelationFilter
  }

  export type UsersOrderByWithRelationInput = {
    id?: SortOrder
    fullName?: SortOrderInput | SortOrder
    email?: SortOrderInput | SortOrder
    password?: SortOrderInput | SortOrder
    deletedBy?: SortOrder
    isDeleted?: SortOrder
    deletedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    LikeRestaurants?: LikeRestaurantsOrderByRelationAggregateInput
    Orders?: OrdersOrderByRelationAggregateInput
    RateRestaurants?: RateRestaurantsOrderByRelationAggregateInput
    _relevance?: UsersOrderByRelevanceInput
  }

  export type UsersWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    email?: string
    AND?: UsersWhereInput | UsersWhereInput[]
    OR?: UsersWhereInput[]
    NOT?: UsersWhereInput | UsersWhereInput[]
    fullName?: StringNullableFilter<"Users"> | string | null
    password?: StringNullableFilter<"Users"> | string | null
    deletedBy?: IntFilter<"Users"> | number
    isDeleted?: BoolFilter<"Users"> | boolean
    deletedAt?: DateTimeFilter<"Users"> | Date | string
    createdAt?: DateTimeFilter<"Users"> | Date | string
    updatedAt?: DateTimeFilter<"Users"> | Date | string
    LikeRestaurants?: LikeRestaurantsListRelationFilter
    Orders?: OrdersListRelationFilter
    RateRestaurants?: RateRestaurantsListRelationFilter
  }, "id" | "email">

  export type UsersOrderByWithAggregationInput = {
    id?: SortOrder
    fullName?: SortOrderInput | SortOrder
    email?: SortOrderInput | SortOrder
    password?: SortOrderInput | SortOrder
    deletedBy?: SortOrder
    isDeleted?: SortOrder
    deletedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: UsersCountOrderByAggregateInput
    _avg?: UsersAvgOrderByAggregateInput
    _max?: UsersMaxOrderByAggregateInput
    _min?: UsersMinOrderByAggregateInput
    _sum?: UsersSumOrderByAggregateInput
  }

  export type UsersScalarWhereWithAggregatesInput = {
    AND?: UsersScalarWhereWithAggregatesInput | UsersScalarWhereWithAggregatesInput[]
    OR?: UsersScalarWhereWithAggregatesInput[]
    NOT?: UsersScalarWhereWithAggregatesInput | UsersScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Users"> | number
    fullName?: StringNullableWithAggregatesFilter<"Users"> | string | null
    email?: StringNullableWithAggregatesFilter<"Users"> | string | null
    password?: StringNullableWithAggregatesFilter<"Users"> | string | null
    deletedBy?: IntWithAggregatesFilter<"Users"> | number
    isDeleted?: BoolWithAggregatesFilter<"Users"> | boolean
    deletedAt?: DateTimeWithAggregatesFilter<"Users"> | Date | string
    createdAt?: DateTimeWithAggregatesFilter<"Users"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Users"> | Date | string
  }

  export type FoodTypesWhereInput = {
    AND?: FoodTypesWhereInput | FoodTypesWhereInput[]
    OR?: FoodTypesWhereInput[]
    NOT?: FoodTypesWhereInput | FoodTypesWhereInput[]
    id?: IntFilter<"FoodTypes"> | number
    typeName?: StringNullableFilter<"FoodTypes"> | string | null
    deletedBy?: IntFilter<"FoodTypes"> | number
    isDeleted?: BoolFilter<"FoodTypes"> | boolean
    deletedAt?: DateTimeFilter<"FoodTypes"> | Date | string
    createdAt?: DateTimeFilter<"FoodTypes"> | Date | string
    updatedAt?: DateTimeFilter<"FoodTypes"> | Date | string
    Foods?: FoodsListRelationFilter
  }

  export type FoodTypesOrderByWithRelationInput = {
    id?: SortOrder
    typeName?: SortOrderInput | SortOrder
    deletedBy?: SortOrder
    isDeleted?: SortOrder
    deletedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    Foods?: FoodsOrderByRelationAggregateInput
    _relevance?: FoodTypesOrderByRelevanceInput
  }

  export type FoodTypesWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: FoodTypesWhereInput | FoodTypesWhereInput[]
    OR?: FoodTypesWhereInput[]
    NOT?: FoodTypesWhereInput | FoodTypesWhereInput[]
    typeName?: StringNullableFilter<"FoodTypes"> | string | null
    deletedBy?: IntFilter<"FoodTypes"> | number
    isDeleted?: BoolFilter<"FoodTypes"> | boolean
    deletedAt?: DateTimeFilter<"FoodTypes"> | Date | string
    createdAt?: DateTimeFilter<"FoodTypes"> | Date | string
    updatedAt?: DateTimeFilter<"FoodTypes"> | Date | string
    Foods?: FoodsListRelationFilter
  }, "id">

  export type FoodTypesOrderByWithAggregationInput = {
    id?: SortOrder
    typeName?: SortOrderInput | SortOrder
    deletedBy?: SortOrder
    isDeleted?: SortOrder
    deletedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: FoodTypesCountOrderByAggregateInput
    _avg?: FoodTypesAvgOrderByAggregateInput
    _max?: FoodTypesMaxOrderByAggregateInput
    _min?: FoodTypesMinOrderByAggregateInput
    _sum?: FoodTypesSumOrderByAggregateInput
  }

  export type FoodTypesScalarWhereWithAggregatesInput = {
    AND?: FoodTypesScalarWhereWithAggregatesInput | FoodTypesScalarWhereWithAggregatesInput[]
    OR?: FoodTypesScalarWhereWithAggregatesInput[]
    NOT?: FoodTypesScalarWhereWithAggregatesInput | FoodTypesScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"FoodTypes"> | number
    typeName?: StringNullableWithAggregatesFilter<"FoodTypes"> | string | null
    deletedBy?: IntWithAggregatesFilter<"FoodTypes"> | number
    isDeleted?: BoolWithAggregatesFilter<"FoodTypes"> | boolean
    deletedAt?: DateTimeWithAggregatesFilter<"FoodTypes"> | Date | string
    createdAt?: DateTimeWithAggregatesFilter<"FoodTypes"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"FoodTypes"> | Date | string
  }

  export type FoodsWhereInput = {
    AND?: FoodsWhereInput | FoodsWhereInput[]
    OR?: FoodsWhereInput[]
    NOT?: FoodsWhereInput | FoodsWhereInput[]
    id?: IntFilter<"Foods"> | number
    foodName?: StringNullableFilter<"Foods"> | string | null
    image?: StringNullableFilter<"Foods"> | string | null
    price?: FloatNullableFilter<"Foods"> | number | null
    description?: StringNullableFilter<"Foods"> | string | null
    typeId?: IntNullableFilter<"Foods"> | number | null
    deletedBy?: IntFilter<"Foods"> | number
    isDeleted?: BoolFilter<"Foods"> | boolean
    deletedAt?: DateTimeFilter<"Foods"> | Date | string
    createdAt?: DateTimeFilter<"Foods"> | Date | string
    updatedAt?: DateTimeFilter<"Foods"> | Date | string
    FoodTypes?: XOR<FoodTypesNullableScalarRelationFilter, FoodTypesWhereInput> | null
    Orders?: OrdersListRelationFilter
    SubFoods?: SubFoodsListRelationFilter
  }

  export type FoodsOrderByWithRelationInput = {
    id?: SortOrder
    foodName?: SortOrderInput | SortOrder
    image?: SortOrderInput | SortOrder
    price?: SortOrderInput | SortOrder
    description?: SortOrderInput | SortOrder
    typeId?: SortOrderInput | SortOrder
    deletedBy?: SortOrder
    isDeleted?: SortOrder
    deletedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    FoodTypes?: FoodTypesOrderByWithRelationInput
    Orders?: OrdersOrderByRelationAggregateInput
    SubFoods?: SubFoodsOrderByRelationAggregateInput
    _relevance?: FoodsOrderByRelevanceInput
  }

  export type FoodsWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: FoodsWhereInput | FoodsWhereInput[]
    OR?: FoodsWhereInput[]
    NOT?: FoodsWhereInput | FoodsWhereInput[]
    foodName?: StringNullableFilter<"Foods"> | string | null
    image?: StringNullableFilter<"Foods"> | string | null
    price?: FloatNullableFilter<"Foods"> | number | null
    description?: StringNullableFilter<"Foods"> | string | null
    typeId?: IntNullableFilter<"Foods"> | number | null
    deletedBy?: IntFilter<"Foods"> | number
    isDeleted?: BoolFilter<"Foods"> | boolean
    deletedAt?: DateTimeFilter<"Foods"> | Date | string
    createdAt?: DateTimeFilter<"Foods"> | Date | string
    updatedAt?: DateTimeFilter<"Foods"> | Date | string
    FoodTypes?: XOR<FoodTypesNullableScalarRelationFilter, FoodTypesWhereInput> | null
    Orders?: OrdersListRelationFilter
    SubFoods?: SubFoodsListRelationFilter
  }, "id">

  export type FoodsOrderByWithAggregationInput = {
    id?: SortOrder
    foodName?: SortOrderInput | SortOrder
    image?: SortOrderInput | SortOrder
    price?: SortOrderInput | SortOrder
    description?: SortOrderInput | SortOrder
    typeId?: SortOrderInput | SortOrder
    deletedBy?: SortOrder
    isDeleted?: SortOrder
    deletedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: FoodsCountOrderByAggregateInput
    _avg?: FoodsAvgOrderByAggregateInput
    _max?: FoodsMaxOrderByAggregateInput
    _min?: FoodsMinOrderByAggregateInput
    _sum?: FoodsSumOrderByAggregateInput
  }

  export type FoodsScalarWhereWithAggregatesInput = {
    AND?: FoodsScalarWhereWithAggregatesInput | FoodsScalarWhereWithAggregatesInput[]
    OR?: FoodsScalarWhereWithAggregatesInput[]
    NOT?: FoodsScalarWhereWithAggregatesInput | FoodsScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Foods"> | number
    foodName?: StringNullableWithAggregatesFilter<"Foods"> | string | null
    image?: StringNullableWithAggregatesFilter<"Foods"> | string | null
    price?: FloatNullableWithAggregatesFilter<"Foods"> | number | null
    description?: StringNullableWithAggregatesFilter<"Foods"> | string | null
    typeId?: IntNullableWithAggregatesFilter<"Foods"> | number | null
    deletedBy?: IntWithAggregatesFilter<"Foods"> | number
    isDeleted?: BoolWithAggregatesFilter<"Foods"> | boolean
    deletedAt?: DateTimeWithAggregatesFilter<"Foods"> | Date | string
    createdAt?: DateTimeWithAggregatesFilter<"Foods"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Foods"> | Date | string
  }

  export type LikeRestaurantsWhereInput = {
    AND?: LikeRestaurantsWhereInput | LikeRestaurantsWhereInput[]
    OR?: LikeRestaurantsWhereInput[]
    NOT?: LikeRestaurantsWhereInput | LikeRestaurantsWhereInput[]
    userId?: IntFilter<"LikeRestaurants"> | number
    resId?: IntFilter<"LikeRestaurants"> | number
    dateLike?: DateTimeNullableFilter<"LikeRestaurants"> | Date | string | null
    Users?: XOR<UsersScalarRelationFilter, UsersWhereInput>
    Restaurants?: XOR<RestaurantsScalarRelationFilter, RestaurantsWhereInput>
  }

  export type LikeRestaurantsOrderByWithRelationInput = {
    userId?: SortOrder
    resId?: SortOrder
    dateLike?: SortOrderInput | SortOrder
    Users?: UsersOrderByWithRelationInput
    Restaurants?: RestaurantsOrderByWithRelationInput
  }

  export type LikeRestaurantsWhereUniqueInput = Prisma.AtLeast<{
    userId_resId?: LikeRestaurantsUserIdResIdCompoundUniqueInput
    AND?: LikeRestaurantsWhereInput | LikeRestaurantsWhereInput[]
    OR?: LikeRestaurantsWhereInput[]
    NOT?: LikeRestaurantsWhereInput | LikeRestaurantsWhereInput[]
    userId?: IntFilter<"LikeRestaurants"> | number
    resId?: IntFilter<"LikeRestaurants"> | number
    dateLike?: DateTimeNullableFilter<"LikeRestaurants"> | Date | string | null
    Users?: XOR<UsersScalarRelationFilter, UsersWhereInput>
    Restaurants?: XOR<RestaurantsScalarRelationFilter, RestaurantsWhereInput>
  }, "userId_resId">

  export type LikeRestaurantsOrderByWithAggregationInput = {
    userId?: SortOrder
    resId?: SortOrder
    dateLike?: SortOrderInput | SortOrder
    _count?: LikeRestaurantsCountOrderByAggregateInput
    _avg?: LikeRestaurantsAvgOrderByAggregateInput
    _max?: LikeRestaurantsMaxOrderByAggregateInput
    _min?: LikeRestaurantsMinOrderByAggregateInput
    _sum?: LikeRestaurantsSumOrderByAggregateInput
  }

  export type LikeRestaurantsScalarWhereWithAggregatesInput = {
    AND?: LikeRestaurantsScalarWhereWithAggregatesInput | LikeRestaurantsScalarWhereWithAggregatesInput[]
    OR?: LikeRestaurantsScalarWhereWithAggregatesInput[]
    NOT?: LikeRestaurantsScalarWhereWithAggregatesInput | LikeRestaurantsScalarWhereWithAggregatesInput[]
    userId?: IntWithAggregatesFilter<"LikeRestaurants"> | number
    resId?: IntWithAggregatesFilter<"LikeRestaurants"> | number
    dateLike?: DateTimeNullableWithAggregatesFilter<"LikeRestaurants"> | Date | string | null
  }

  export type OrdersWhereInput = {
    AND?: OrdersWhereInput | OrdersWhereInput[]
    OR?: OrdersWhereInput[]
    NOT?: OrdersWhereInput | OrdersWhereInput[]
    id?: IntFilter<"Orders"> | number
    userId?: IntNullableFilter<"Orders"> | number | null
    foodId?: IntNullableFilter<"Orders"> | number | null
    amount?: IntNullableFilter<"Orders"> | number | null
    code?: StringNullableFilter<"Orders"> | string | null
    arrSubId?: StringNullableFilter<"Orders"> | string | null
    deletedBy?: IntFilter<"Orders"> | number
    isDeleted?: BoolFilter<"Orders"> | boolean
    deletedAt?: DateTimeFilter<"Orders"> | Date | string
    createdAt?: DateTimeFilter<"Orders"> | Date | string
    updatedAt?: DateTimeFilter<"Orders"> | Date | string
    Users?: XOR<UsersNullableScalarRelationFilter, UsersWhereInput> | null
    Foods?: XOR<FoodsNullableScalarRelationFilter, FoodsWhereInput> | null
  }

  export type OrdersOrderByWithRelationInput = {
    id?: SortOrder
    userId?: SortOrderInput | SortOrder
    foodId?: SortOrderInput | SortOrder
    amount?: SortOrderInput | SortOrder
    code?: SortOrderInput | SortOrder
    arrSubId?: SortOrderInput | SortOrder
    deletedBy?: SortOrder
    isDeleted?: SortOrder
    deletedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    Users?: UsersOrderByWithRelationInput
    Foods?: FoodsOrderByWithRelationInput
    _relevance?: OrdersOrderByRelevanceInput
  }

  export type OrdersWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: OrdersWhereInput | OrdersWhereInput[]
    OR?: OrdersWhereInput[]
    NOT?: OrdersWhereInput | OrdersWhereInput[]
    userId?: IntNullableFilter<"Orders"> | number | null
    foodId?: IntNullableFilter<"Orders"> | number | null
    amount?: IntNullableFilter<"Orders"> | number | null
    code?: StringNullableFilter<"Orders"> | string | null
    arrSubId?: StringNullableFilter<"Orders"> | string | null
    deletedBy?: IntFilter<"Orders"> | number
    isDeleted?: BoolFilter<"Orders"> | boolean
    deletedAt?: DateTimeFilter<"Orders"> | Date | string
    createdAt?: DateTimeFilter<"Orders"> | Date | string
    updatedAt?: DateTimeFilter<"Orders"> | Date | string
    Users?: XOR<UsersNullableScalarRelationFilter, UsersWhereInput> | null
    Foods?: XOR<FoodsNullableScalarRelationFilter, FoodsWhereInput> | null
  }, "id">

  export type OrdersOrderByWithAggregationInput = {
    id?: SortOrder
    userId?: SortOrderInput | SortOrder
    foodId?: SortOrderInput | SortOrder
    amount?: SortOrderInput | SortOrder
    code?: SortOrderInput | SortOrder
    arrSubId?: SortOrderInput | SortOrder
    deletedBy?: SortOrder
    isDeleted?: SortOrder
    deletedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: OrdersCountOrderByAggregateInput
    _avg?: OrdersAvgOrderByAggregateInput
    _max?: OrdersMaxOrderByAggregateInput
    _min?: OrdersMinOrderByAggregateInput
    _sum?: OrdersSumOrderByAggregateInput
  }

  export type OrdersScalarWhereWithAggregatesInput = {
    AND?: OrdersScalarWhereWithAggregatesInput | OrdersScalarWhereWithAggregatesInput[]
    OR?: OrdersScalarWhereWithAggregatesInput[]
    NOT?: OrdersScalarWhereWithAggregatesInput | OrdersScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Orders"> | number
    userId?: IntNullableWithAggregatesFilter<"Orders"> | number | null
    foodId?: IntNullableWithAggregatesFilter<"Orders"> | number | null
    amount?: IntNullableWithAggregatesFilter<"Orders"> | number | null
    code?: StringNullableWithAggregatesFilter<"Orders"> | string | null
    arrSubId?: StringNullableWithAggregatesFilter<"Orders"> | string | null
    deletedBy?: IntWithAggregatesFilter<"Orders"> | number
    isDeleted?: BoolWithAggregatesFilter<"Orders"> | boolean
    deletedAt?: DateTimeWithAggregatesFilter<"Orders"> | Date | string
    createdAt?: DateTimeWithAggregatesFilter<"Orders"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Orders"> | Date | string
  }

  export type RateRestaurantsWhereInput = {
    AND?: RateRestaurantsWhereInput | RateRestaurantsWhereInput[]
    OR?: RateRestaurantsWhereInput[]
    NOT?: RateRestaurantsWhereInput | RateRestaurantsWhereInput[]
    userId?: IntFilter<"RateRestaurants"> | number
    resId?: IntFilter<"RateRestaurants"> | number
    amount?: IntNullableFilter<"RateRestaurants"> | number | null
    dateRate?: DateTimeNullableFilter<"RateRestaurants"> | Date | string | null
    Users?: XOR<UsersScalarRelationFilter, UsersWhereInput>
    Restaurants?: XOR<RestaurantsScalarRelationFilter, RestaurantsWhereInput>
  }

  export type RateRestaurantsOrderByWithRelationInput = {
    userId?: SortOrder
    resId?: SortOrder
    amount?: SortOrderInput | SortOrder
    dateRate?: SortOrderInput | SortOrder
    Users?: UsersOrderByWithRelationInput
    Restaurants?: RestaurantsOrderByWithRelationInput
  }

  export type RateRestaurantsWhereUniqueInput = Prisma.AtLeast<{
    userId_resId?: RateRestaurantsUserIdResIdCompoundUniqueInput
    AND?: RateRestaurantsWhereInput | RateRestaurantsWhereInput[]
    OR?: RateRestaurantsWhereInput[]
    NOT?: RateRestaurantsWhereInput | RateRestaurantsWhereInput[]
    userId?: IntFilter<"RateRestaurants"> | number
    resId?: IntFilter<"RateRestaurants"> | number
    amount?: IntNullableFilter<"RateRestaurants"> | number | null
    dateRate?: DateTimeNullableFilter<"RateRestaurants"> | Date | string | null
    Users?: XOR<UsersScalarRelationFilter, UsersWhereInput>
    Restaurants?: XOR<RestaurantsScalarRelationFilter, RestaurantsWhereInput>
  }, "userId_resId">

  export type RateRestaurantsOrderByWithAggregationInput = {
    userId?: SortOrder
    resId?: SortOrder
    amount?: SortOrderInput | SortOrder
    dateRate?: SortOrderInput | SortOrder
    _count?: RateRestaurantsCountOrderByAggregateInput
    _avg?: RateRestaurantsAvgOrderByAggregateInput
    _max?: RateRestaurantsMaxOrderByAggregateInput
    _min?: RateRestaurantsMinOrderByAggregateInput
    _sum?: RateRestaurantsSumOrderByAggregateInput
  }

  export type RateRestaurantsScalarWhereWithAggregatesInput = {
    AND?: RateRestaurantsScalarWhereWithAggregatesInput | RateRestaurantsScalarWhereWithAggregatesInput[]
    OR?: RateRestaurantsScalarWhereWithAggregatesInput[]
    NOT?: RateRestaurantsScalarWhereWithAggregatesInput | RateRestaurantsScalarWhereWithAggregatesInput[]
    userId?: IntWithAggregatesFilter<"RateRestaurants"> | number
    resId?: IntWithAggregatesFilter<"RateRestaurants"> | number
    amount?: IntNullableWithAggregatesFilter<"RateRestaurants"> | number | null
    dateRate?: DateTimeNullableWithAggregatesFilter<"RateRestaurants"> | Date | string | null
  }

  export type RestaurantsWhereInput = {
    AND?: RestaurantsWhereInput | RestaurantsWhereInput[]
    OR?: RestaurantsWhereInput[]
    NOT?: RestaurantsWhereInput | RestaurantsWhereInput[]
    id?: IntFilter<"Restaurants"> | number
    resName?: StringNullableFilter<"Restaurants"> | string | null
    image?: StringNullableFilter<"Restaurants"> | string | null
    description?: StringNullableFilter<"Restaurants"> | string | null
    deletedBy?: IntFilter<"Restaurants"> | number
    isDeleted?: BoolFilter<"Restaurants"> | boolean
    deletedAt?: DateTimeFilter<"Restaurants"> | Date | string
    createdAt?: DateTimeFilter<"Restaurants"> | Date | string
    updatedAt?: DateTimeFilter<"Restaurants"> | Date | string
    LikeRestaurants?: LikeRestaurantsListRelationFilter
    RateRestaurants?: RateRestaurantsListRelationFilter
  }

  export type RestaurantsOrderByWithRelationInput = {
    id?: SortOrder
    resName?: SortOrderInput | SortOrder
    image?: SortOrderInput | SortOrder
    description?: SortOrderInput | SortOrder
    deletedBy?: SortOrder
    isDeleted?: SortOrder
    deletedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    LikeRestaurants?: LikeRestaurantsOrderByRelationAggregateInput
    RateRestaurants?: RateRestaurantsOrderByRelationAggregateInput
    _relevance?: RestaurantsOrderByRelevanceInput
  }

  export type RestaurantsWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: RestaurantsWhereInput | RestaurantsWhereInput[]
    OR?: RestaurantsWhereInput[]
    NOT?: RestaurantsWhereInput | RestaurantsWhereInput[]
    resName?: StringNullableFilter<"Restaurants"> | string | null
    image?: StringNullableFilter<"Restaurants"> | string | null
    description?: StringNullableFilter<"Restaurants"> | string | null
    deletedBy?: IntFilter<"Restaurants"> | number
    isDeleted?: BoolFilter<"Restaurants"> | boolean
    deletedAt?: DateTimeFilter<"Restaurants"> | Date | string
    createdAt?: DateTimeFilter<"Restaurants"> | Date | string
    updatedAt?: DateTimeFilter<"Restaurants"> | Date | string
    LikeRestaurants?: LikeRestaurantsListRelationFilter
    RateRestaurants?: RateRestaurantsListRelationFilter
  }, "id">

  export type RestaurantsOrderByWithAggregationInput = {
    id?: SortOrder
    resName?: SortOrderInput | SortOrder
    image?: SortOrderInput | SortOrder
    description?: SortOrderInput | SortOrder
    deletedBy?: SortOrder
    isDeleted?: SortOrder
    deletedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: RestaurantsCountOrderByAggregateInput
    _avg?: RestaurantsAvgOrderByAggregateInput
    _max?: RestaurantsMaxOrderByAggregateInput
    _min?: RestaurantsMinOrderByAggregateInput
    _sum?: RestaurantsSumOrderByAggregateInput
  }

  export type RestaurantsScalarWhereWithAggregatesInput = {
    AND?: RestaurantsScalarWhereWithAggregatesInput | RestaurantsScalarWhereWithAggregatesInput[]
    OR?: RestaurantsScalarWhereWithAggregatesInput[]
    NOT?: RestaurantsScalarWhereWithAggregatesInput | RestaurantsScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Restaurants"> | number
    resName?: StringNullableWithAggregatesFilter<"Restaurants"> | string | null
    image?: StringNullableWithAggregatesFilter<"Restaurants"> | string | null
    description?: StringNullableWithAggregatesFilter<"Restaurants"> | string | null
    deletedBy?: IntWithAggregatesFilter<"Restaurants"> | number
    isDeleted?: BoolWithAggregatesFilter<"Restaurants"> | boolean
    deletedAt?: DateTimeWithAggregatesFilter<"Restaurants"> | Date | string
    createdAt?: DateTimeWithAggregatesFilter<"Restaurants"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Restaurants"> | Date | string
  }

  export type SubFoodsWhereInput = {
    AND?: SubFoodsWhereInput | SubFoodsWhereInput[]
    OR?: SubFoodsWhereInput[]
    NOT?: SubFoodsWhereInput | SubFoodsWhereInput[]
    id?: IntFilter<"SubFoods"> | number
    subName?: StringNullableFilter<"SubFoods"> | string | null
    subPrice?: FloatNullableFilter<"SubFoods"> | number | null
    foodId?: IntNullableFilter<"SubFoods"> | number | null
    deletedBy?: IntFilter<"SubFoods"> | number
    isDeleted?: BoolFilter<"SubFoods"> | boolean
    deletedAt?: DateTimeFilter<"SubFoods"> | Date | string
    createdAt?: DateTimeFilter<"SubFoods"> | Date | string
    updatedAt?: DateTimeFilter<"SubFoods"> | Date | string
    Foods?: XOR<FoodsNullableScalarRelationFilter, FoodsWhereInput> | null
  }

  export type SubFoodsOrderByWithRelationInput = {
    id?: SortOrder
    subName?: SortOrderInput | SortOrder
    subPrice?: SortOrderInput | SortOrder
    foodId?: SortOrderInput | SortOrder
    deletedBy?: SortOrder
    isDeleted?: SortOrder
    deletedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    Foods?: FoodsOrderByWithRelationInput
    _relevance?: SubFoodsOrderByRelevanceInput
  }

  export type SubFoodsWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: SubFoodsWhereInput | SubFoodsWhereInput[]
    OR?: SubFoodsWhereInput[]
    NOT?: SubFoodsWhereInput | SubFoodsWhereInput[]
    subName?: StringNullableFilter<"SubFoods"> | string | null
    subPrice?: FloatNullableFilter<"SubFoods"> | number | null
    foodId?: IntNullableFilter<"SubFoods"> | number | null
    deletedBy?: IntFilter<"SubFoods"> | number
    isDeleted?: BoolFilter<"SubFoods"> | boolean
    deletedAt?: DateTimeFilter<"SubFoods"> | Date | string
    createdAt?: DateTimeFilter<"SubFoods"> | Date | string
    updatedAt?: DateTimeFilter<"SubFoods"> | Date | string
    Foods?: XOR<FoodsNullableScalarRelationFilter, FoodsWhereInput> | null
  }, "id">

  export type SubFoodsOrderByWithAggregationInput = {
    id?: SortOrder
    subName?: SortOrderInput | SortOrder
    subPrice?: SortOrderInput | SortOrder
    foodId?: SortOrderInput | SortOrder
    deletedBy?: SortOrder
    isDeleted?: SortOrder
    deletedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: SubFoodsCountOrderByAggregateInput
    _avg?: SubFoodsAvgOrderByAggregateInput
    _max?: SubFoodsMaxOrderByAggregateInput
    _min?: SubFoodsMinOrderByAggregateInput
    _sum?: SubFoodsSumOrderByAggregateInput
  }

  export type SubFoodsScalarWhereWithAggregatesInput = {
    AND?: SubFoodsScalarWhereWithAggregatesInput | SubFoodsScalarWhereWithAggregatesInput[]
    OR?: SubFoodsScalarWhereWithAggregatesInput[]
    NOT?: SubFoodsScalarWhereWithAggregatesInput | SubFoodsScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"SubFoods"> | number
    subName?: StringNullableWithAggregatesFilter<"SubFoods"> | string | null
    subPrice?: FloatNullableWithAggregatesFilter<"SubFoods"> | number | null
    foodId?: IntNullableWithAggregatesFilter<"SubFoods"> | number | null
    deletedBy?: IntWithAggregatesFilter<"SubFoods"> | number
    isDeleted?: BoolWithAggregatesFilter<"SubFoods"> | boolean
    deletedAt?: DateTimeWithAggregatesFilter<"SubFoods"> | Date | string
    createdAt?: DateTimeWithAggregatesFilter<"SubFoods"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"SubFoods"> | Date | string
  }

  export type UsersCreateInput = {
    fullName?: string | null
    email?: string | null
    password?: string | null
    deletedBy?: number
    isDeleted?: boolean
    deletedAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
    LikeRestaurants?: LikeRestaurantsCreateNestedManyWithoutUsersInput
    Orders?: OrdersCreateNestedManyWithoutUsersInput
    RateRestaurants?: RateRestaurantsCreateNestedManyWithoutUsersInput
  }

  export type UsersUncheckedCreateInput = {
    id?: number
    fullName?: string | null
    email?: string | null
    password?: string | null
    deletedBy?: number
    isDeleted?: boolean
    deletedAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
    LikeRestaurants?: LikeRestaurantsUncheckedCreateNestedManyWithoutUsersInput
    Orders?: OrdersUncheckedCreateNestedManyWithoutUsersInput
    RateRestaurants?: RateRestaurantsUncheckedCreateNestedManyWithoutUsersInput
  }

  export type UsersUpdateInput = {
    fullName?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    password?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    LikeRestaurants?: LikeRestaurantsUpdateManyWithoutUsersNestedInput
    Orders?: OrdersUpdateManyWithoutUsersNestedInput
    RateRestaurants?: RateRestaurantsUpdateManyWithoutUsersNestedInput
  }

  export type UsersUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    fullName?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    password?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    LikeRestaurants?: LikeRestaurantsUncheckedUpdateManyWithoutUsersNestedInput
    Orders?: OrdersUncheckedUpdateManyWithoutUsersNestedInput
    RateRestaurants?: RateRestaurantsUncheckedUpdateManyWithoutUsersNestedInput
  }

  export type UsersCreateManyInput = {
    id?: number
    fullName?: string | null
    email?: string | null
    password?: string | null
    deletedBy?: number
    isDeleted?: boolean
    deletedAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type UsersUpdateManyMutationInput = {
    fullName?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    password?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UsersUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    fullName?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    password?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FoodTypesCreateInput = {
    typeName?: string | null
    deletedBy?: number
    isDeleted?: boolean
    deletedAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
    Foods?: FoodsCreateNestedManyWithoutFoodTypesInput
  }

  export type FoodTypesUncheckedCreateInput = {
    id?: number
    typeName?: string | null
    deletedBy?: number
    isDeleted?: boolean
    deletedAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
    Foods?: FoodsUncheckedCreateNestedManyWithoutFoodTypesInput
  }

  export type FoodTypesUpdateInput = {
    typeName?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    Foods?: FoodsUpdateManyWithoutFoodTypesNestedInput
  }

  export type FoodTypesUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    typeName?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    Foods?: FoodsUncheckedUpdateManyWithoutFoodTypesNestedInput
  }

  export type FoodTypesCreateManyInput = {
    id?: number
    typeName?: string | null
    deletedBy?: number
    isDeleted?: boolean
    deletedAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type FoodTypesUpdateManyMutationInput = {
    typeName?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FoodTypesUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    typeName?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FoodsCreateInput = {
    foodName?: string | null
    image?: string | null
    price?: number | null
    description?: string | null
    deletedBy?: number
    isDeleted?: boolean
    deletedAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
    FoodTypes?: FoodTypesCreateNestedOneWithoutFoodsInput
    Orders?: OrdersCreateNestedManyWithoutFoodsInput
    SubFoods?: SubFoodsCreateNestedManyWithoutFoodsInput
  }

  export type FoodsUncheckedCreateInput = {
    id?: number
    foodName?: string | null
    image?: string | null
    price?: number | null
    description?: string | null
    typeId?: number | null
    deletedBy?: number
    isDeleted?: boolean
    deletedAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
    Orders?: OrdersUncheckedCreateNestedManyWithoutFoodsInput
    SubFoods?: SubFoodsUncheckedCreateNestedManyWithoutFoodsInput
  }

  export type FoodsUpdateInput = {
    foodName?: NullableStringFieldUpdateOperationsInput | string | null
    image?: NullableStringFieldUpdateOperationsInput | string | null
    price?: NullableFloatFieldUpdateOperationsInput | number | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    FoodTypes?: FoodTypesUpdateOneWithoutFoodsNestedInput
    Orders?: OrdersUpdateManyWithoutFoodsNestedInput
    SubFoods?: SubFoodsUpdateManyWithoutFoodsNestedInput
  }

  export type FoodsUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    foodName?: NullableStringFieldUpdateOperationsInput | string | null
    image?: NullableStringFieldUpdateOperationsInput | string | null
    price?: NullableFloatFieldUpdateOperationsInput | number | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    typeId?: NullableIntFieldUpdateOperationsInput | number | null
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    Orders?: OrdersUncheckedUpdateManyWithoutFoodsNestedInput
    SubFoods?: SubFoodsUncheckedUpdateManyWithoutFoodsNestedInput
  }

  export type FoodsCreateManyInput = {
    id?: number
    foodName?: string | null
    image?: string | null
    price?: number | null
    description?: string | null
    typeId?: number | null
    deletedBy?: number
    isDeleted?: boolean
    deletedAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type FoodsUpdateManyMutationInput = {
    foodName?: NullableStringFieldUpdateOperationsInput | string | null
    image?: NullableStringFieldUpdateOperationsInput | string | null
    price?: NullableFloatFieldUpdateOperationsInput | number | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FoodsUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    foodName?: NullableStringFieldUpdateOperationsInput | string | null
    image?: NullableStringFieldUpdateOperationsInput | string | null
    price?: NullableFloatFieldUpdateOperationsInput | number | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    typeId?: NullableIntFieldUpdateOperationsInput | number | null
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type LikeRestaurantsCreateInput = {
    dateLike?: Date | string | null
    Users: UsersCreateNestedOneWithoutLikeRestaurantsInput
    Restaurants: RestaurantsCreateNestedOneWithoutLikeRestaurantsInput
  }

  export type LikeRestaurantsUncheckedCreateInput = {
    userId: number
    resId: number
    dateLike?: Date | string | null
  }

  export type LikeRestaurantsUpdateInput = {
    dateLike?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    Users?: UsersUpdateOneRequiredWithoutLikeRestaurantsNestedInput
    Restaurants?: RestaurantsUpdateOneRequiredWithoutLikeRestaurantsNestedInput
  }

  export type LikeRestaurantsUncheckedUpdateInput = {
    userId?: IntFieldUpdateOperationsInput | number
    resId?: IntFieldUpdateOperationsInput | number
    dateLike?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type LikeRestaurantsCreateManyInput = {
    userId: number
    resId: number
    dateLike?: Date | string | null
  }

  export type LikeRestaurantsUpdateManyMutationInput = {
    dateLike?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type LikeRestaurantsUncheckedUpdateManyInput = {
    userId?: IntFieldUpdateOperationsInput | number
    resId?: IntFieldUpdateOperationsInput | number
    dateLike?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type OrdersCreateInput = {
    amount?: number | null
    code?: string | null
    arrSubId?: string | null
    deletedBy?: number
    isDeleted?: boolean
    deletedAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
    Users?: UsersCreateNestedOneWithoutOrdersInput
    Foods?: FoodsCreateNestedOneWithoutOrdersInput
  }

  export type OrdersUncheckedCreateInput = {
    id?: number
    userId?: number | null
    foodId?: number | null
    amount?: number | null
    code?: string | null
    arrSubId?: string | null
    deletedBy?: number
    isDeleted?: boolean
    deletedAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type OrdersUpdateInput = {
    amount?: NullableIntFieldUpdateOperationsInput | number | null
    code?: NullableStringFieldUpdateOperationsInput | string | null
    arrSubId?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    Users?: UsersUpdateOneWithoutOrdersNestedInput
    Foods?: FoodsUpdateOneWithoutOrdersNestedInput
  }

  export type OrdersUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    userId?: NullableIntFieldUpdateOperationsInput | number | null
    foodId?: NullableIntFieldUpdateOperationsInput | number | null
    amount?: NullableIntFieldUpdateOperationsInput | number | null
    code?: NullableStringFieldUpdateOperationsInput | string | null
    arrSubId?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OrdersCreateManyInput = {
    id?: number
    userId?: number | null
    foodId?: number | null
    amount?: number | null
    code?: string | null
    arrSubId?: string | null
    deletedBy?: number
    isDeleted?: boolean
    deletedAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type OrdersUpdateManyMutationInput = {
    amount?: NullableIntFieldUpdateOperationsInput | number | null
    code?: NullableStringFieldUpdateOperationsInput | string | null
    arrSubId?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OrdersUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    userId?: NullableIntFieldUpdateOperationsInput | number | null
    foodId?: NullableIntFieldUpdateOperationsInput | number | null
    amount?: NullableIntFieldUpdateOperationsInput | number | null
    code?: NullableStringFieldUpdateOperationsInput | string | null
    arrSubId?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RateRestaurantsCreateInput = {
    amount?: number | null
    dateRate?: Date | string | null
    Users: UsersCreateNestedOneWithoutRateRestaurantsInput
    Restaurants: RestaurantsCreateNestedOneWithoutRateRestaurantsInput
  }

  export type RateRestaurantsUncheckedCreateInput = {
    userId: number
    resId: number
    amount?: number | null
    dateRate?: Date | string | null
  }

  export type RateRestaurantsUpdateInput = {
    amount?: NullableIntFieldUpdateOperationsInput | number | null
    dateRate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    Users?: UsersUpdateOneRequiredWithoutRateRestaurantsNestedInput
    Restaurants?: RestaurantsUpdateOneRequiredWithoutRateRestaurantsNestedInput
  }

  export type RateRestaurantsUncheckedUpdateInput = {
    userId?: IntFieldUpdateOperationsInput | number
    resId?: IntFieldUpdateOperationsInput | number
    amount?: NullableIntFieldUpdateOperationsInput | number | null
    dateRate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type RateRestaurantsCreateManyInput = {
    userId: number
    resId: number
    amount?: number | null
    dateRate?: Date | string | null
  }

  export type RateRestaurantsUpdateManyMutationInput = {
    amount?: NullableIntFieldUpdateOperationsInput | number | null
    dateRate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type RateRestaurantsUncheckedUpdateManyInput = {
    userId?: IntFieldUpdateOperationsInput | number
    resId?: IntFieldUpdateOperationsInput | number
    amount?: NullableIntFieldUpdateOperationsInput | number | null
    dateRate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type RestaurantsCreateInput = {
    resName?: string | null
    image?: string | null
    description?: string | null
    deletedBy?: number
    isDeleted?: boolean
    deletedAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
    LikeRestaurants?: LikeRestaurantsCreateNestedManyWithoutRestaurantsInput
    RateRestaurants?: RateRestaurantsCreateNestedManyWithoutRestaurantsInput
  }

  export type RestaurantsUncheckedCreateInput = {
    id?: number
    resName?: string | null
    image?: string | null
    description?: string | null
    deletedBy?: number
    isDeleted?: boolean
    deletedAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
    LikeRestaurants?: LikeRestaurantsUncheckedCreateNestedManyWithoutRestaurantsInput
    RateRestaurants?: RateRestaurantsUncheckedCreateNestedManyWithoutRestaurantsInput
  }

  export type RestaurantsUpdateInput = {
    resName?: NullableStringFieldUpdateOperationsInput | string | null
    image?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    LikeRestaurants?: LikeRestaurantsUpdateManyWithoutRestaurantsNestedInput
    RateRestaurants?: RateRestaurantsUpdateManyWithoutRestaurantsNestedInput
  }

  export type RestaurantsUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    resName?: NullableStringFieldUpdateOperationsInput | string | null
    image?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    LikeRestaurants?: LikeRestaurantsUncheckedUpdateManyWithoutRestaurantsNestedInput
    RateRestaurants?: RateRestaurantsUncheckedUpdateManyWithoutRestaurantsNestedInput
  }

  export type RestaurantsCreateManyInput = {
    id?: number
    resName?: string | null
    image?: string | null
    description?: string | null
    deletedBy?: number
    isDeleted?: boolean
    deletedAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type RestaurantsUpdateManyMutationInput = {
    resName?: NullableStringFieldUpdateOperationsInput | string | null
    image?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RestaurantsUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    resName?: NullableStringFieldUpdateOperationsInput | string | null
    image?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SubFoodsCreateInput = {
    subName?: string | null
    subPrice?: number | null
    deletedBy?: number
    isDeleted?: boolean
    deletedAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
    Foods?: FoodsCreateNestedOneWithoutSubFoodsInput
  }

  export type SubFoodsUncheckedCreateInput = {
    id?: number
    subName?: string | null
    subPrice?: number | null
    foodId?: number | null
    deletedBy?: number
    isDeleted?: boolean
    deletedAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type SubFoodsUpdateInput = {
    subName?: NullableStringFieldUpdateOperationsInput | string | null
    subPrice?: NullableFloatFieldUpdateOperationsInput | number | null
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    Foods?: FoodsUpdateOneWithoutSubFoodsNestedInput
  }

  export type SubFoodsUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    subName?: NullableStringFieldUpdateOperationsInput | string | null
    subPrice?: NullableFloatFieldUpdateOperationsInput | number | null
    foodId?: NullableIntFieldUpdateOperationsInput | number | null
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SubFoodsCreateManyInput = {
    id?: number
    subName?: string | null
    subPrice?: number | null
    foodId?: number | null
    deletedBy?: number
    isDeleted?: boolean
    deletedAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type SubFoodsUpdateManyMutationInput = {
    subName?: NullableStringFieldUpdateOperationsInput | string | null
    subPrice?: NullableFloatFieldUpdateOperationsInput | number | null
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SubFoodsUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    subName?: NullableStringFieldUpdateOperationsInput | string | null
    subPrice?: NullableFloatFieldUpdateOperationsInput | number | null
    foodId?: NullableIntFieldUpdateOperationsInput | number | null
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    search?: string
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type BoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type LikeRestaurantsListRelationFilter = {
    every?: LikeRestaurantsWhereInput
    some?: LikeRestaurantsWhereInput
    none?: LikeRestaurantsWhereInput
  }

  export type OrdersListRelationFilter = {
    every?: OrdersWhereInput
    some?: OrdersWhereInput
    none?: OrdersWhereInput
  }

  export type RateRestaurantsListRelationFilter = {
    every?: RateRestaurantsWhereInput
    some?: RateRestaurantsWhereInput
    none?: RateRestaurantsWhereInput
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type LikeRestaurantsOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type OrdersOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type RateRestaurantsOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type UsersOrderByRelevanceInput = {
    fields: UsersOrderByRelevanceFieldEnum | UsersOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type UsersCountOrderByAggregateInput = {
    id?: SortOrder
    fullName?: SortOrder
    email?: SortOrder
    password?: SortOrder
    deletedBy?: SortOrder
    isDeleted?: SortOrder
    deletedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type UsersAvgOrderByAggregateInput = {
    id?: SortOrder
    deletedBy?: SortOrder
  }

  export type UsersMaxOrderByAggregateInput = {
    id?: SortOrder
    fullName?: SortOrder
    email?: SortOrder
    password?: SortOrder
    deletedBy?: SortOrder
    isDeleted?: SortOrder
    deletedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type UsersMinOrderByAggregateInput = {
    id?: SortOrder
    fullName?: SortOrder
    email?: SortOrder
    password?: SortOrder
    deletedBy?: SortOrder
    isDeleted?: SortOrder
    deletedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type UsersSumOrderByAggregateInput = {
    id?: SortOrder
    deletedBy?: SortOrder
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    search?: string
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type BoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type FoodsListRelationFilter = {
    every?: FoodsWhereInput
    some?: FoodsWhereInput
    none?: FoodsWhereInput
  }

  export type FoodsOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type FoodTypesOrderByRelevanceInput = {
    fields: FoodTypesOrderByRelevanceFieldEnum | FoodTypesOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type FoodTypesCountOrderByAggregateInput = {
    id?: SortOrder
    typeName?: SortOrder
    deletedBy?: SortOrder
    isDeleted?: SortOrder
    deletedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type FoodTypesAvgOrderByAggregateInput = {
    id?: SortOrder
    deletedBy?: SortOrder
  }

  export type FoodTypesMaxOrderByAggregateInput = {
    id?: SortOrder
    typeName?: SortOrder
    deletedBy?: SortOrder
    isDeleted?: SortOrder
    deletedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type FoodTypesMinOrderByAggregateInput = {
    id?: SortOrder
    typeName?: SortOrder
    deletedBy?: SortOrder
    isDeleted?: SortOrder
    deletedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type FoodTypesSumOrderByAggregateInput = {
    id?: SortOrder
    deletedBy?: SortOrder
  }

  export type FloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }

  export type IntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type FoodTypesNullableScalarRelationFilter = {
    is?: FoodTypesWhereInput | null
    isNot?: FoodTypesWhereInput | null
  }

  export type SubFoodsListRelationFilter = {
    every?: SubFoodsWhereInput
    some?: SubFoodsWhereInput
    none?: SubFoodsWhereInput
  }

  export type SubFoodsOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type FoodsOrderByRelevanceInput = {
    fields: FoodsOrderByRelevanceFieldEnum | FoodsOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type FoodsCountOrderByAggregateInput = {
    id?: SortOrder
    foodName?: SortOrder
    image?: SortOrder
    price?: SortOrder
    description?: SortOrder
    typeId?: SortOrder
    deletedBy?: SortOrder
    isDeleted?: SortOrder
    deletedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type FoodsAvgOrderByAggregateInput = {
    id?: SortOrder
    price?: SortOrder
    typeId?: SortOrder
    deletedBy?: SortOrder
  }

  export type FoodsMaxOrderByAggregateInput = {
    id?: SortOrder
    foodName?: SortOrder
    image?: SortOrder
    price?: SortOrder
    description?: SortOrder
    typeId?: SortOrder
    deletedBy?: SortOrder
    isDeleted?: SortOrder
    deletedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type FoodsMinOrderByAggregateInput = {
    id?: SortOrder
    foodName?: SortOrder
    image?: SortOrder
    price?: SortOrder
    description?: SortOrder
    typeId?: SortOrder
    deletedBy?: SortOrder
    isDeleted?: SortOrder
    deletedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type FoodsSumOrderByAggregateInput = {
    id?: SortOrder
    price?: SortOrder
    typeId?: SortOrder
    deletedBy?: SortOrder
  }

  export type FloatNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedFloatNullableFilter<$PrismaModel>
    _min?: NestedFloatNullableFilter<$PrismaModel>
    _max?: NestedFloatNullableFilter<$PrismaModel>
  }

  export type IntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type DateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | null
    notIn?: Date[] | string[] | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type UsersScalarRelationFilter = {
    is?: UsersWhereInput
    isNot?: UsersWhereInput
  }

  export type RestaurantsScalarRelationFilter = {
    is?: RestaurantsWhereInput
    isNot?: RestaurantsWhereInput
  }

  export type LikeRestaurantsUserIdResIdCompoundUniqueInput = {
    userId: number
    resId: number
  }

  export type LikeRestaurantsCountOrderByAggregateInput = {
    userId?: SortOrder
    resId?: SortOrder
    dateLike?: SortOrder
  }

  export type LikeRestaurantsAvgOrderByAggregateInput = {
    userId?: SortOrder
    resId?: SortOrder
  }

  export type LikeRestaurantsMaxOrderByAggregateInput = {
    userId?: SortOrder
    resId?: SortOrder
    dateLike?: SortOrder
  }

  export type LikeRestaurantsMinOrderByAggregateInput = {
    userId?: SortOrder
    resId?: SortOrder
    dateLike?: SortOrder
  }

  export type LikeRestaurantsSumOrderByAggregateInput = {
    userId?: SortOrder
    resId?: SortOrder
  }

  export type DateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | null
    notIn?: Date[] | string[] | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type UsersNullableScalarRelationFilter = {
    is?: UsersWhereInput | null
    isNot?: UsersWhereInput | null
  }

  export type FoodsNullableScalarRelationFilter = {
    is?: FoodsWhereInput | null
    isNot?: FoodsWhereInput | null
  }

  export type OrdersOrderByRelevanceInput = {
    fields: OrdersOrderByRelevanceFieldEnum | OrdersOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type OrdersCountOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    foodId?: SortOrder
    amount?: SortOrder
    code?: SortOrder
    arrSubId?: SortOrder
    deletedBy?: SortOrder
    isDeleted?: SortOrder
    deletedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type OrdersAvgOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    foodId?: SortOrder
    amount?: SortOrder
    deletedBy?: SortOrder
  }

  export type OrdersMaxOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    foodId?: SortOrder
    amount?: SortOrder
    code?: SortOrder
    arrSubId?: SortOrder
    deletedBy?: SortOrder
    isDeleted?: SortOrder
    deletedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type OrdersMinOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    foodId?: SortOrder
    amount?: SortOrder
    code?: SortOrder
    arrSubId?: SortOrder
    deletedBy?: SortOrder
    isDeleted?: SortOrder
    deletedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type OrdersSumOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    foodId?: SortOrder
    amount?: SortOrder
    deletedBy?: SortOrder
  }

  export type RateRestaurantsUserIdResIdCompoundUniqueInput = {
    userId: number
    resId: number
  }

  export type RateRestaurantsCountOrderByAggregateInput = {
    userId?: SortOrder
    resId?: SortOrder
    amount?: SortOrder
    dateRate?: SortOrder
  }

  export type RateRestaurantsAvgOrderByAggregateInput = {
    userId?: SortOrder
    resId?: SortOrder
    amount?: SortOrder
  }

  export type RateRestaurantsMaxOrderByAggregateInput = {
    userId?: SortOrder
    resId?: SortOrder
    amount?: SortOrder
    dateRate?: SortOrder
  }

  export type RateRestaurantsMinOrderByAggregateInput = {
    userId?: SortOrder
    resId?: SortOrder
    amount?: SortOrder
    dateRate?: SortOrder
  }

  export type RateRestaurantsSumOrderByAggregateInput = {
    userId?: SortOrder
    resId?: SortOrder
    amount?: SortOrder
  }

  export type RestaurantsOrderByRelevanceInput = {
    fields: RestaurantsOrderByRelevanceFieldEnum | RestaurantsOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type RestaurantsCountOrderByAggregateInput = {
    id?: SortOrder
    resName?: SortOrder
    image?: SortOrder
    description?: SortOrder
    deletedBy?: SortOrder
    isDeleted?: SortOrder
    deletedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type RestaurantsAvgOrderByAggregateInput = {
    id?: SortOrder
    deletedBy?: SortOrder
  }

  export type RestaurantsMaxOrderByAggregateInput = {
    id?: SortOrder
    resName?: SortOrder
    image?: SortOrder
    description?: SortOrder
    deletedBy?: SortOrder
    isDeleted?: SortOrder
    deletedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type RestaurantsMinOrderByAggregateInput = {
    id?: SortOrder
    resName?: SortOrder
    image?: SortOrder
    description?: SortOrder
    deletedBy?: SortOrder
    isDeleted?: SortOrder
    deletedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type RestaurantsSumOrderByAggregateInput = {
    id?: SortOrder
    deletedBy?: SortOrder
  }

  export type SubFoodsOrderByRelevanceInput = {
    fields: SubFoodsOrderByRelevanceFieldEnum | SubFoodsOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type SubFoodsCountOrderByAggregateInput = {
    id?: SortOrder
    subName?: SortOrder
    subPrice?: SortOrder
    foodId?: SortOrder
    deletedBy?: SortOrder
    isDeleted?: SortOrder
    deletedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type SubFoodsAvgOrderByAggregateInput = {
    id?: SortOrder
    subPrice?: SortOrder
    foodId?: SortOrder
    deletedBy?: SortOrder
  }

  export type SubFoodsMaxOrderByAggregateInput = {
    id?: SortOrder
    subName?: SortOrder
    subPrice?: SortOrder
    foodId?: SortOrder
    deletedBy?: SortOrder
    isDeleted?: SortOrder
    deletedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type SubFoodsMinOrderByAggregateInput = {
    id?: SortOrder
    subName?: SortOrder
    subPrice?: SortOrder
    foodId?: SortOrder
    deletedBy?: SortOrder
    isDeleted?: SortOrder
    deletedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type SubFoodsSumOrderByAggregateInput = {
    id?: SortOrder
    subPrice?: SortOrder
    foodId?: SortOrder
    deletedBy?: SortOrder
  }

  export type LikeRestaurantsCreateNestedManyWithoutUsersInput = {
    create?: XOR<LikeRestaurantsCreateWithoutUsersInput, LikeRestaurantsUncheckedCreateWithoutUsersInput> | LikeRestaurantsCreateWithoutUsersInput[] | LikeRestaurantsUncheckedCreateWithoutUsersInput[]
    connectOrCreate?: LikeRestaurantsCreateOrConnectWithoutUsersInput | LikeRestaurantsCreateOrConnectWithoutUsersInput[]
    createMany?: LikeRestaurantsCreateManyUsersInputEnvelope
    connect?: LikeRestaurantsWhereUniqueInput | LikeRestaurantsWhereUniqueInput[]
  }

  export type OrdersCreateNestedManyWithoutUsersInput = {
    create?: XOR<OrdersCreateWithoutUsersInput, OrdersUncheckedCreateWithoutUsersInput> | OrdersCreateWithoutUsersInput[] | OrdersUncheckedCreateWithoutUsersInput[]
    connectOrCreate?: OrdersCreateOrConnectWithoutUsersInput | OrdersCreateOrConnectWithoutUsersInput[]
    createMany?: OrdersCreateManyUsersInputEnvelope
    connect?: OrdersWhereUniqueInput | OrdersWhereUniqueInput[]
  }

  export type RateRestaurantsCreateNestedManyWithoutUsersInput = {
    create?: XOR<RateRestaurantsCreateWithoutUsersInput, RateRestaurantsUncheckedCreateWithoutUsersInput> | RateRestaurantsCreateWithoutUsersInput[] | RateRestaurantsUncheckedCreateWithoutUsersInput[]
    connectOrCreate?: RateRestaurantsCreateOrConnectWithoutUsersInput | RateRestaurantsCreateOrConnectWithoutUsersInput[]
    createMany?: RateRestaurantsCreateManyUsersInputEnvelope
    connect?: RateRestaurantsWhereUniqueInput | RateRestaurantsWhereUniqueInput[]
  }

  export type LikeRestaurantsUncheckedCreateNestedManyWithoutUsersInput = {
    create?: XOR<LikeRestaurantsCreateWithoutUsersInput, LikeRestaurantsUncheckedCreateWithoutUsersInput> | LikeRestaurantsCreateWithoutUsersInput[] | LikeRestaurantsUncheckedCreateWithoutUsersInput[]
    connectOrCreate?: LikeRestaurantsCreateOrConnectWithoutUsersInput | LikeRestaurantsCreateOrConnectWithoutUsersInput[]
    createMany?: LikeRestaurantsCreateManyUsersInputEnvelope
    connect?: LikeRestaurantsWhereUniqueInput | LikeRestaurantsWhereUniqueInput[]
  }

  export type OrdersUncheckedCreateNestedManyWithoutUsersInput = {
    create?: XOR<OrdersCreateWithoutUsersInput, OrdersUncheckedCreateWithoutUsersInput> | OrdersCreateWithoutUsersInput[] | OrdersUncheckedCreateWithoutUsersInput[]
    connectOrCreate?: OrdersCreateOrConnectWithoutUsersInput | OrdersCreateOrConnectWithoutUsersInput[]
    createMany?: OrdersCreateManyUsersInputEnvelope
    connect?: OrdersWhereUniqueInput | OrdersWhereUniqueInput[]
  }

  export type RateRestaurantsUncheckedCreateNestedManyWithoutUsersInput = {
    create?: XOR<RateRestaurantsCreateWithoutUsersInput, RateRestaurantsUncheckedCreateWithoutUsersInput> | RateRestaurantsCreateWithoutUsersInput[] | RateRestaurantsUncheckedCreateWithoutUsersInput[]
    connectOrCreate?: RateRestaurantsCreateOrConnectWithoutUsersInput | RateRestaurantsCreateOrConnectWithoutUsersInput[]
    createMany?: RateRestaurantsCreateManyUsersInputEnvelope
    connect?: RateRestaurantsWhereUniqueInput | RateRestaurantsWhereUniqueInput[]
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type BoolFieldUpdateOperationsInput = {
    set?: boolean
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type LikeRestaurantsUpdateManyWithoutUsersNestedInput = {
    create?: XOR<LikeRestaurantsCreateWithoutUsersInput, LikeRestaurantsUncheckedCreateWithoutUsersInput> | LikeRestaurantsCreateWithoutUsersInput[] | LikeRestaurantsUncheckedCreateWithoutUsersInput[]
    connectOrCreate?: LikeRestaurantsCreateOrConnectWithoutUsersInput | LikeRestaurantsCreateOrConnectWithoutUsersInput[]
    upsert?: LikeRestaurantsUpsertWithWhereUniqueWithoutUsersInput | LikeRestaurantsUpsertWithWhereUniqueWithoutUsersInput[]
    createMany?: LikeRestaurantsCreateManyUsersInputEnvelope
    set?: LikeRestaurantsWhereUniqueInput | LikeRestaurantsWhereUniqueInput[]
    disconnect?: LikeRestaurantsWhereUniqueInput | LikeRestaurantsWhereUniqueInput[]
    delete?: LikeRestaurantsWhereUniqueInput | LikeRestaurantsWhereUniqueInput[]
    connect?: LikeRestaurantsWhereUniqueInput | LikeRestaurantsWhereUniqueInput[]
    update?: LikeRestaurantsUpdateWithWhereUniqueWithoutUsersInput | LikeRestaurantsUpdateWithWhereUniqueWithoutUsersInput[]
    updateMany?: LikeRestaurantsUpdateManyWithWhereWithoutUsersInput | LikeRestaurantsUpdateManyWithWhereWithoutUsersInput[]
    deleteMany?: LikeRestaurantsScalarWhereInput | LikeRestaurantsScalarWhereInput[]
  }

  export type OrdersUpdateManyWithoutUsersNestedInput = {
    create?: XOR<OrdersCreateWithoutUsersInput, OrdersUncheckedCreateWithoutUsersInput> | OrdersCreateWithoutUsersInput[] | OrdersUncheckedCreateWithoutUsersInput[]
    connectOrCreate?: OrdersCreateOrConnectWithoutUsersInput | OrdersCreateOrConnectWithoutUsersInput[]
    upsert?: OrdersUpsertWithWhereUniqueWithoutUsersInput | OrdersUpsertWithWhereUniqueWithoutUsersInput[]
    createMany?: OrdersCreateManyUsersInputEnvelope
    set?: OrdersWhereUniqueInput | OrdersWhereUniqueInput[]
    disconnect?: OrdersWhereUniqueInput | OrdersWhereUniqueInput[]
    delete?: OrdersWhereUniqueInput | OrdersWhereUniqueInput[]
    connect?: OrdersWhereUniqueInput | OrdersWhereUniqueInput[]
    update?: OrdersUpdateWithWhereUniqueWithoutUsersInput | OrdersUpdateWithWhereUniqueWithoutUsersInput[]
    updateMany?: OrdersUpdateManyWithWhereWithoutUsersInput | OrdersUpdateManyWithWhereWithoutUsersInput[]
    deleteMany?: OrdersScalarWhereInput | OrdersScalarWhereInput[]
  }

  export type RateRestaurantsUpdateManyWithoutUsersNestedInput = {
    create?: XOR<RateRestaurantsCreateWithoutUsersInput, RateRestaurantsUncheckedCreateWithoutUsersInput> | RateRestaurantsCreateWithoutUsersInput[] | RateRestaurantsUncheckedCreateWithoutUsersInput[]
    connectOrCreate?: RateRestaurantsCreateOrConnectWithoutUsersInput | RateRestaurantsCreateOrConnectWithoutUsersInput[]
    upsert?: RateRestaurantsUpsertWithWhereUniqueWithoutUsersInput | RateRestaurantsUpsertWithWhereUniqueWithoutUsersInput[]
    createMany?: RateRestaurantsCreateManyUsersInputEnvelope
    set?: RateRestaurantsWhereUniqueInput | RateRestaurantsWhereUniqueInput[]
    disconnect?: RateRestaurantsWhereUniqueInput | RateRestaurantsWhereUniqueInput[]
    delete?: RateRestaurantsWhereUniqueInput | RateRestaurantsWhereUniqueInput[]
    connect?: RateRestaurantsWhereUniqueInput | RateRestaurantsWhereUniqueInput[]
    update?: RateRestaurantsUpdateWithWhereUniqueWithoutUsersInput | RateRestaurantsUpdateWithWhereUniqueWithoutUsersInput[]
    updateMany?: RateRestaurantsUpdateManyWithWhereWithoutUsersInput | RateRestaurantsUpdateManyWithWhereWithoutUsersInput[]
    deleteMany?: RateRestaurantsScalarWhereInput | RateRestaurantsScalarWhereInput[]
  }

  export type LikeRestaurantsUncheckedUpdateManyWithoutUsersNestedInput = {
    create?: XOR<LikeRestaurantsCreateWithoutUsersInput, LikeRestaurantsUncheckedCreateWithoutUsersInput> | LikeRestaurantsCreateWithoutUsersInput[] | LikeRestaurantsUncheckedCreateWithoutUsersInput[]
    connectOrCreate?: LikeRestaurantsCreateOrConnectWithoutUsersInput | LikeRestaurantsCreateOrConnectWithoutUsersInput[]
    upsert?: LikeRestaurantsUpsertWithWhereUniqueWithoutUsersInput | LikeRestaurantsUpsertWithWhereUniqueWithoutUsersInput[]
    createMany?: LikeRestaurantsCreateManyUsersInputEnvelope
    set?: LikeRestaurantsWhereUniqueInput | LikeRestaurantsWhereUniqueInput[]
    disconnect?: LikeRestaurantsWhereUniqueInput | LikeRestaurantsWhereUniqueInput[]
    delete?: LikeRestaurantsWhereUniqueInput | LikeRestaurantsWhereUniqueInput[]
    connect?: LikeRestaurantsWhereUniqueInput | LikeRestaurantsWhereUniqueInput[]
    update?: LikeRestaurantsUpdateWithWhereUniqueWithoutUsersInput | LikeRestaurantsUpdateWithWhereUniqueWithoutUsersInput[]
    updateMany?: LikeRestaurantsUpdateManyWithWhereWithoutUsersInput | LikeRestaurantsUpdateManyWithWhereWithoutUsersInput[]
    deleteMany?: LikeRestaurantsScalarWhereInput | LikeRestaurantsScalarWhereInput[]
  }

  export type OrdersUncheckedUpdateManyWithoutUsersNestedInput = {
    create?: XOR<OrdersCreateWithoutUsersInput, OrdersUncheckedCreateWithoutUsersInput> | OrdersCreateWithoutUsersInput[] | OrdersUncheckedCreateWithoutUsersInput[]
    connectOrCreate?: OrdersCreateOrConnectWithoutUsersInput | OrdersCreateOrConnectWithoutUsersInput[]
    upsert?: OrdersUpsertWithWhereUniqueWithoutUsersInput | OrdersUpsertWithWhereUniqueWithoutUsersInput[]
    createMany?: OrdersCreateManyUsersInputEnvelope
    set?: OrdersWhereUniqueInput | OrdersWhereUniqueInput[]
    disconnect?: OrdersWhereUniqueInput | OrdersWhereUniqueInput[]
    delete?: OrdersWhereUniqueInput | OrdersWhereUniqueInput[]
    connect?: OrdersWhereUniqueInput | OrdersWhereUniqueInput[]
    update?: OrdersUpdateWithWhereUniqueWithoutUsersInput | OrdersUpdateWithWhereUniqueWithoutUsersInput[]
    updateMany?: OrdersUpdateManyWithWhereWithoutUsersInput | OrdersUpdateManyWithWhereWithoutUsersInput[]
    deleteMany?: OrdersScalarWhereInput | OrdersScalarWhereInput[]
  }

  export type RateRestaurantsUncheckedUpdateManyWithoutUsersNestedInput = {
    create?: XOR<RateRestaurantsCreateWithoutUsersInput, RateRestaurantsUncheckedCreateWithoutUsersInput> | RateRestaurantsCreateWithoutUsersInput[] | RateRestaurantsUncheckedCreateWithoutUsersInput[]
    connectOrCreate?: RateRestaurantsCreateOrConnectWithoutUsersInput | RateRestaurantsCreateOrConnectWithoutUsersInput[]
    upsert?: RateRestaurantsUpsertWithWhereUniqueWithoutUsersInput | RateRestaurantsUpsertWithWhereUniqueWithoutUsersInput[]
    createMany?: RateRestaurantsCreateManyUsersInputEnvelope
    set?: RateRestaurantsWhereUniqueInput | RateRestaurantsWhereUniqueInput[]
    disconnect?: RateRestaurantsWhereUniqueInput | RateRestaurantsWhereUniqueInput[]
    delete?: RateRestaurantsWhereUniqueInput | RateRestaurantsWhereUniqueInput[]
    connect?: RateRestaurantsWhereUniqueInput | RateRestaurantsWhereUniqueInput[]
    update?: RateRestaurantsUpdateWithWhereUniqueWithoutUsersInput | RateRestaurantsUpdateWithWhereUniqueWithoutUsersInput[]
    updateMany?: RateRestaurantsUpdateManyWithWhereWithoutUsersInput | RateRestaurantsUpdateManyWithWhereWithoutUsersInput[]
    deleteMany?: RateRestaurantsScalarWhereInput | RateRestaurantsScalarWhereInput[]
  }

  export type FoodsCreateNestedManyWithoutFoodTypesInput = {
    create?: XOR<FoodsCreateWithoutFoodTypesInput, FoodsUncheckedCreateWithoutFoodTypesInput> | FoodsCreateWithoutFoodTypesInput[] | FoodsUncheckedCreateWithoutFoodTypesInput[]
    connectOrCreate?: FoodsCreateOrConnectWithoutFoodTypesInput | FoodsCreateOrConnectWithoutFoodTypesInput[]
    createMany?: FoodsCreateManyFoodTypesInputEnvelope
    connect?: FoodsWhereUniqueInput | FoodsWhereUniqueInput[]
  }

  export type FoodsUncheckedCreateNestedManyWithoutFoodTypesInput = {
    create?: XOR<FoodsCreateWithoutFoodTypesInput, FoodsUncheckedCreateWithoutFoodTypesInput> | FoodsCreateWithoutFoodTypesInput[] | FoodsUncheckedCreateWithoutFoodTypesInput[]
    connectOrCreate?: FoodsCreateOrConnectWithoutFoodTypesInput | FoodsCreateOrConnectWithoutFoodTypesInput[]
    createMany?: FoodsCreateManyFoodTypesInputEnvelope
    connect?: FoodsWhereUniqueInput | FoodsWhereUniqueInput[]
  }

  export type FoodsUpdateManyWithoutFoodTypesNestedInput = {
    create?: XOR<FoodsCreateWithoutFoodTypesInput, FoodsUncheckedCreateWithoutFoodTypesInput> | FoodsCreateWithoutFoodTypesInput[] | FoodsUncheckedCreateWithoutFoodTypesInput[]
    connectOrCreate?: FoodsCreateOrConnectWithoutFoodTypesInput | FoodsCreateOrConnectWithoutFoodTypesInput[]
    upsert?: FoodsUpsertWithWhereUniqueWithoutFoodTypesInput | FoodsUpsertWithWhereUniqueWithoutFoodTypesInput[]
    createMany?: FoodsCreateManyFoodTypesInputEnvelope
    set?: FoodsWhereUniqueInput | FoodsWhereUniqueInput[]
    disconnect?: FoodsWhereUniqueInput | FoodsWhereUniqueInput[]
    delete?: FoodsWhereUniqueInput | FoodsWhereUniqueInput[]
    connect?: FoodsWhereUniqueInput | FoodsWhereUniqueInput[]
    update?: FoodsUpdateWithWhereUniqueWithoutFoodTypesInput | FoodsUpdateWithWhereUniqueWithoutFoodTypesInput[]
    updateMany?: FoodsUpdateManyWithWhereWithoutFoodTypesInput | FoodsUpdateManyWithWhereWithoutFoodTypesInput[]
    deleteMany?: FoodsScalarWhereInput | FoodsScalarWhereInput[]
  }

  export type FoodsUncheckedUpdateManyWithoutFoodTypesNestedInput = {
    create?: XOR<FoodsCreateWithoutFoodTypesInput, FoodsUncheckedCreateWithoutFoodTypesInput> | FoodsCreateWithoutFoodTypesInput[] | FoodsUncheckedCreateWithoutFoodTypesInput[]
    connectOrCreate?: FoodsCreateOrConnectWithoutFoodTypesInput | FoodsCreateOrConnectWithoutFoodTypesInput[]
    upsert?: FoodsUpsertWithWhereUniqueWithoutFoodTypesInput | FoodsUpsertWithWhereUniqueWithoutFoodTypesInput[]
    createMany?: FoodsCreateManyFoodTypesInputEnvelope
    set?: FoodsWhereUniqueInput | FoodsWhereUniqueInput[]
    disconnect?: FoodsWhereUniqueInput | FoodsWhereUniqueInput[]
    delete?: FoodsWhereUniqueInput | FoodsWhereUniqueInput[]
    connect?: FoodsWhereUniqueInput | FoodsWhereUniqueInput[]
    update?: FoodsUpdateWithWhereUniqueWithoutFoodTypesInput | FoodsUpdateWithWhereUniqueWithoutFoodTypesInput[]
    updateMany?: FoodsUpdateManyWithWhereWithoutFoodTypesInput | FoodsUpdateManyWithWhereWithoutFoodTypesInput[]
    deleteMany?: FoodsScalarWhereInput | FoodsScalarWhereInput[]
  }

  export type FoodTypesCreateNestedOneWithoutFoodsInput = {
    create?: XOR<FoodTypesCreateWithoutFoodsInput, FoodTypesUncheckedCreateWithoutFoodsInput>
    connectOrCreate?: FoodTypesCreateOrConnectWithoutFoodsInput
    connect?: FoodTypesWhereUniqueInput
  }

  export type OrdersCreateNestedManyWithoutFoodsInput = {
    create?: XOR<OrdersCreateWithoutFoodsInput, OrdersUncheckedCreateWithoutFoodsInput> | OrdersCreateWithoutFoodsInput[] | OrdersUncheckedCreateWithoutFoodsInput[]
    connectOrCreate?: OrdersCreateOrConnectWithoutFoodsInput | OrdersCreateOrConnectWithoutFoodsInput[]
    createMany?: OrdersCreateManyFoodsInputEnvelope
    connect?: OrdersWhereUniqueInput | OrdersWhereUniqueInput[]
  }

  export type SubFoodsCreateNestedManyWithoutFoodsInput = {
    create?: XOR<SubFoodsCreateWithoutFoodsInput, SubFoodsUncheckedCreateWithoutFoodsInput> | SubFoodsCreateWithoutFoodsInput[] | SubFoodsUncheckedCreateWithoutFoodsInput[]
    connectOrCreate?: SubFoodsCreateOrConnectWithoutFoodsInput | SubFoodsCreateOrConnectWithoutFoodsInput[]
    createMany?: SubFoodsCreateManyFoodsInputEnvelope
    connect?: SubFoodsWhereUniqueInput | SubFoodsWhereUniqueInput[]
  }

  export type OrdersUncheckedCreateNestedManyWithoutFoodsInput = {
    create?: XOR<OrdersCreateWithoutFoodsInput, OrdersUncheckedCreateWithoutFoodsInput> | OrdersCreateWithoutFoodsInput[] | OrdersUncheckedCreateWithoutFoodsInput[]
    connectOrCreate?: OrdersCreateOrConnectWithoutFoodsInput | OrdersCreateOrConnectWithoutFoodsInput[]
    createMany?: OrdersCreateManyFoodsInputEnvelope
    connect?: OrdersWhereUniqueInput | OrdersWhereUniqueInput[]
  }

  export type SubFoodsUncheckedCreateNestedManyWithoutFoodsInput = {
    create?: XOR<SubFoodsCreateWithoutFoodsInput, SubFoodsUncheckedCreateWithoutFoodsInput> | SubFoodsCreateWithoutFoodsInput[] | SubFoodsUncheckedCreateWithoutFoodsInput[]
    connectOrCreate?: SubFoodsCreateOrConnectWithoutFoodsInput | SubFoodsCreateOrConnectWithoutFoodsInput[]
    createMany?: SubFoodsCreateManyFoodsInputEnvelope
    connect?: SubFoodsWhereUniqueInput | SubFoodsWhereUniqueInput[]
  }

  export type NullableFloatFieldUpdateOperationsInput = {
    set?: number | null
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type FoodTypesUpdateOneWithoutFoodsNestedInput = {
    create?: XOR<FoodTypesCreateWithoutFoodsInput, FoodTypesUncheckedCreateWithoutFoodsInput>
    connectOrCreate?: FoodTypesCreateOrConnectWithoutFoodsInput
    upsert?: FoodTypesUpsertWithoutFoodsInput
    disconnect?: FoodTypesWhereInput | boolean
    delete?: FoodTypesWhereInput | boolean
    connect?: FoodTypesWhereUniqueInput
    update?: XOR<XOR<FoodTypesUpdateToOneWithWhereWithoutFoodsInput, FoodTypesUpdateWithoutFoodsInput>, FoodTypesUncheckedUpdateWithoutFoodsInput>
  }

  export type OrdersUpdateManyWithoutFoodsNestedInput = {
    create?: XOR<OrdersCreateWithoutFoodsInput, OrdersUncheckedCreateWithoutFoodsInput> | OrdersCreateWithoutFoodsInput[] | OrdersUncheckedCreateWithoutFoodsInput[]
    connectOrCreate?: OrdersCreateOrConnectWithoutFoodsInput | OrdersCreateOrConnectWithoutFoodsInput[]
    upsert?: OrdersUpsertWithWhereUniqueWithoutFoodsInput | OrdersUpsertWithWhereUniqueWithoutFoodsInput[]
    createMany?: OrdersCreateManyFoodsInputEnvelope
    set?: OrdersWhereUniqueInput | OrdersWhereUniqueInput[]
    disconnect?: OrdersWhereUniqueInput | OrdersWhereUniqueInput[]
    delete?: OrdersWhereUniqueInput | OrdersWhereUniqueInput[]
    connect?: OrdersWhereUniqueInput | OrdersWhereUniqueInput[]
    update?: OrdersUpdateWithWhereUniqueWithoutFoodsInput | OrdersUpdateWithWhereUniqueWithoutFoodsInput[]
    updateMany?: OrdersUpdateManyWithWhereWithoutFoodsInput | OrdersUpdateManyWithWhereWithoutFoodsInput[]
    deleteMany?: OrdersScalarWhereInput | OrdersScalarWhereInput[]
  }

  export type SubFoodsUpdateManyWithoutFoodsNestedInput = {
    create?: XOR<SubFoodsCreateWithoutFoodsInput, SubFoodsUncheckedCreateWithoutFoodsInput> | SubFoodsCreateWithoutFoodsInput[] | SubFoodsUncheckedCreateWithoutFoodsInput[]
    connectOrCreate?: SubFoodsCreateOrConnectWithoutFoodsInput | SubFoodsCreateOrConnectWithoutFoodsInput[]
    upsert?: SubFoodsUpsertWithWhereUniqueWithoutFoodsInput | SubFoodsUpsertWithWhereUniqueWithoutFoodsInput[]
    createMany?: SubFoodsCreateManyFoodsInputEnvelope
    set?: SubFoodsWhereUniqueInput | SubFoodsWhereUniqueInput[]
    disconnect?: SubFoodsWhereUniqueInput | SubFoodsWhereUniqueInput[]
    delete?: SubFoodsWhereUniqueInput | SubFoodsWhereUniqueInput[]
    connect?: SubFoodsWhereUniqueInput | SubFoodsWhereUniqueInput[]
    update?: SubFoodsUpdateWithWhereUniqueWithoutFoodsInput | SubFoodsUpdateWithWhereUniqueWithoutFoodsInput[]
    updateMany?: SubFoodsUpdateManyWithWhereWithoutFoodsInput | SubFoodsUpdateManyWithWhereWithoutFoodsInput[]
    deleteMany?: SubFoodsScalarWhereInput | SubFoodsScalarWhereInput[]
  }

  export type NullableIntFieldUpdateOperationsInput = {
    set?: number | null
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type OrdersUncheckedUpdateManyWithoutFoodsNestedInput = {
    create?: XOR<OrdersCreateWithoutFoodsInput, OrdersUncheckedCreateWithoutFoodsInput> | OrdersCreateWithoutFoodsInput[] | OrdersUncheckedCreateWithoutFoodsInput[]
    connectOrCreate?: OrdersCreateOrConnectWithoutFoodsInput | OrdersCreateOrConnectWithoutFoodsInput[]
    upsert?: OrdersUpsertWithWhereUniqueWithoutFoodsInput | OrdersUpsertWithWhereUniqueWithoutFoodsInput[]
    createMany?: OrdersCreateManyFoodsInputEnvelope
    set?: OrdersWhereUniqueInput | OrdersWhereUniqueInput[]
    disconnect?: OrdersWhereUniqueInput | OrdersWhereUniqueInput[]
    delete?: OrdersWhereUniqueInput | OrdersWhereUniqueInput[]
    connect?: OrdersWhereUniqueInput | OrdersWhereUniqueInput[]
    update?: OrdersUpdateWithWhereUniqueWithoutFoodsInput | OrdersUpdateWithWhereUniqueWithoutFoodsInput[]
    updateMany?: OrdersUpdateManyWithWhereWithoutFoodsInput | OrdersUpdateManyWithWhereWithoutFoodsInput[]
    deleteMany?: OrdersScalarWhereInput | OrdersScalarWhereInput[]
  }

  export type SubFoodsUncheckedUpdateManyWithoutFoodsNestedInput = {
    create?: XOR<SubFoodsCreateWithoutFoodsInput, SubFoodsUncheckedCreateWithoutFoodsInput> | SubFoodsCreateWithoutFoodsInput[] | SubFoodsUncheckedCreateWithoutFoodsInput[]
    connectOrCreate?: SubFoodsCreateOrConnectWithoutFoodsInput | SubFoodsCreateOrConnectWithoutFoodsInput[]
    upsert?: SubFoodsUpsertWithWhereUniqueWithoutFoodsInput | SubFoodsUpsertWithWhereUniqueWithoutFoodsInput[]
    createMany?: SubFoodsCreateManyFoodsInputEnvelope
    set?: SubFoodsWhereUniqueInput | SubFoodsWhereUniqueInput[]
    disconnect?: SubFoodsWhereUniqueInput | SubFoodsWhereUniqueInput[]
    delete?: SubFoodsWhereUniqueInput | SubFoodsWhereUniqueInput[]
    connect?: SubFoodsWhereUniqueInput | SubFoodsWhereUniqueInput[]
    update?: SubFoodsUpdateWithWhereUniqueWithoutFoodsInput | SubFoodsUpdateWithWhereUniqueWithoutFoodsInput[]
    updateMany?: SubFoodsUpdateManyWithWhereWithoutFoodsInput | SubFoodsUpdateManyWithWhereWithoutFoodsInput[]
    deleteMany?: SubFoodsScalarWhereInput | SubFoodsScalarWhereInput[]
  }

  export type UsersCreateNestedOneWithoutLikeRestaurantsInput = {
    create?: XOR<UsersCreateWithoutLikeRestaurantsInput, UsersUncheckedCreateWithoutLikeRestaurantsInput>
    connectOrCreate?: UsersCreateOrConnectWithoutLikeRestaurantsInput
    connect?: UsersWhereUniqueInput
  }

  export type RestaurantsCreateNestedOneWithoutLikeRestaurantsInput = {
    create?: XOR<RestaurantsCreateWithoutLikeRestaurantsInput, RestaurantsUncheckedCreateWithoutLikeRestaurantsInput>
    connectOrCreate?: RestaurantsCreateOrConnectWithoutLikeRestaurantsInput
    connect?: RestaurantsWhereUniqueInput
  }

  export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null
  }

  export type UsersUpdateOneRequiredWithoutLikeRestaurantsNestedInput = {
    create?: XOR<UsersCreateWithoutLikeRestaurantsInput, UsersUncheckedCreateWithoutLikeRestaurantsInput>
    connectOrCreate?: UsersCreateOrConnectWithoutLikeRestaurantsInput
    upsert?: UsersUpsertWithoutLikeRestaurantsInput
    connect?: UsersWhereUniqueInput
    update?: XOR<XOR<UsersUpdateToOneWithWhereWithoutLikeRestaurantsInput, UsersUpdateWithoutLikeRestaurantsInput>, UsersUncheckedUpdateWithoutLikeRestaurantsInput>
  }

  export type RestaurantsUpdateOneRequiredWithoutLikeRestaurantsNestedInput = {
    create?: XOR<RestaurantsCreateWithoutLikeRestaurantsInput, RestaurantsUncheckedCreateWithoutLikeRestaurantsInput>
    connectOrCreate?: RestaurantsCreateOrConnectWithoutLikeRestaurantsInput
    upsert?: RestaurantsUpsertWithoutLikeRestaurantsInput
    connect?: RestaurantsWhereUniqueInput
    update?: XOR<XOR<RestaurantsUpdateToOneWithWhereWithoutLikeRestaurantsInput, RestaurantsUpdateWithoutLikeRestaurantsInput>, RestaurantsUncheckedUpdateWithoutLikeRestaurantsInput>
  }

  export type UsersCreateNestedOneWithoutOrdersInput = {
    create?: XOR<UsersCreateWithoutOrdersInput, UsersUncheckedCreateWithoutOrdersInput>
    connectOrCreate?: UsersCreateOrConnectWithoutOrdersInput
    connect?: UsersWhereUniqueInput
  }

  export type FoodsCreateNestedOneWithoutOrdersInput = {
    create?: XOR<FoodsCreateWithoutOrdersInput, FoodsUncheckedCreateWithoutOrdersInput>
    connectOrCreate?: FoodsCreateOrConnectWithoutOrdersInput
    connect?: FoodsWhereUniqueInput
  }

  export type UsersUpdateOneWithoutOrdersNestedInput = {
    create?: XOR<UsersCreateWithoutOrdersInput, UsersUncheckedCreateWithoutOrdersInput>
    connectOrCreate?: UsersCreateOrConnectWithoutOrdersInput
    upsert?: UsersUpsertWithoutOrdersInput
    disconnect?: UsersWhereInput | boolean
    delete?: UsersWhereInput | boolean
    connect?: UsersWhereUniqueInput
    update?: XOR<XOR<UsersUpdateToOneWithWhereWithoutOrdersInput, UsersUpdateWithoutOrdersInput>, UsersUncheckedUpdateWithoutOrdersInput>
  }

  export type FoodsUpdateOneWithoutOrdersNestedInput = {
    create?: XOR<FoodsCreateWithoutOrdersInput, FoodsUncheckedCreateWithoutOrdersInput>
    connectOrCreate?: FoodsCreateOrConnectWithoutOrdersInput
    upsert?: FoodsUpsertWithoutOrdersInput
    disconnect?: FoodsWhereInput | boolean
    delete?: FoodsWhereInput | boolean
    connect?: FoodsWhereUniqueInput
    update?: XOR<XOR<FoodsUpdateToOneWithWhereWithoutOrdersInput, FoodsUpdateWithoutOrdersInput>, FoodsUncheckedUpdateWithoutOrdersInput>
  }

  export type UsersCreateNestedOneWithoutRateRestaurantsInput = {
    create?: XOR<UsersCreateWithoutRateRestaurantsInput, UsersUncheckedCreateWithoutRateRestaurantsInput>
    connectOrCreate?: UsersCreateOrConnectWithoutRateRestaurantsInput
    connect?: UsersWhereUniqueInput
  }

  export type RestaurantsCreateNestedOneWithoutRateRestaurantsInput = {
    create?: XOR<RestaurantsCreateWithoutRateRestaurantsInput, RestaurantsUncheckedCreateWithoutRateRestaurantsInput>
    connectOrCreate?: RestaurantsCreateOrConnectWithoutRateRestaurantsInput
    connect?: RestaurantsWhereUniqueInput
  }

  export type UsersUpdateOneRequiredWithoutRateRestaurantsNestedInput = {
    create?: XOR<UsersCreateWithoutRateRestaurantsInput, UsersUncheckedCreateWithoutRateRestaurantsInput>
    connectOrCreate?: UsersCreateOrConnectWithoutRateRestaurantsInput
    upsert?: UsersUpsertWithoutRateRestaurantsInput
    connect?: UsersWhereUniqueInput
    update?: XOR<XOR<UsersUpdateToOneWithWhereWithoutRateRestaurantsInput, UsersUpdateWithoutRateRestaurantsInput>, UsersUncheckedUpdateWithoutRateRestaurantsInput>
  }

  export type RestaurantsUpdateOneRequiredWithoutRateRestaurantsNestedInput = {
    create?: XOR<RestaurantsCreateWithoutRateRestaurantsInput, RestaurantsUncheckedCreateWithoutRateRestaurantsInput>
    connectOrCreate?: RestaurantsCreateOrConnectWithoutRateRestaurantsInput
    upsert?: RestaurantsUpsertWithoutRateRestaurantsInput
    connect?: RestaurantsWhereUniqueInput
    update?: XOR<XOR<RestaurantsUpdateToOneWithWhereWithoutRateRestaurantsInput, RestaurantsUpdateWithoutRateRestaurantsInput>, RestaurantsUncheckedUpdateWithoutRateRestaurantsInput>
  }

  export type LikeRestaurantsCreateNestedManyWithoutRestaurantsInput = {
    create?: XOR<LikeRestaurantsCreateWithoutRestaurantsInput, LikeRestaurantsUncheckedCreateWithoutRestaurantsInput> | LikeRestaurantsCreateWithoutRestaurantsInput[] | LikeRestaurantsUncheckedCreateWithoutRestaurantsInput[]
    connectOrCreate?: LikeRestaurantsCreateOrConnectWithoutRestaurantsInput | LikeRestaurantsCreateOrConnectWithoutRestaurantsInput[]
    createMany?: LikeRestaurantsCreateManyRestaurantsInputEnvelope
    connect?: LikeRestaurantsWhereUniqueInput | LikeRestaurantsWhereUniqueInput[]
  }

  export type RateRestaurantsCreateNestedManyWithoutRestaurantsInput = {
    create?: XOR<RateRestaurantsCreateWithoutRestaurantsInput, RateRestaurantsUncheckedCreateWithoutRestaurantsInput> | RateRestaurantsCreateWithoutRestaurantsInput[] | RateRestaurantsUncheckedCreateWithoutRestaurantsInput[]
    connectOrCreate?: RateRestaurantsCreateOrConnectWithoutRestaurantsInput | RateRestaurantsCreateOrConnectWithoutRestaurantsInput[]
    createMany?: RateRestaurantsCreateManyRestaurantsInputEnvelope
    connect?: RateRestaurantsWhereUniqueInput | RateRestaurantsWhereUniqueInput[]
  }

  export type LikeRestaurantsUncheckedCreateNestedManyWithoutRestaurantsInput = {
    create?: XOR<LikeRestaurantsCreateWithoutRestaurantsInput, LikeRestaurantsUncheckedCreateWithoutRestaurantsInput> | LikeRestaurantsCreateWithoutRestaurantsInput[] | LikeRestaurantsUncheckedCreateWithoutRestaurantsInput[]
    connectOrCreate?: LikeRestaurantsCreateOrConnectWithoutRestaurantsInput | LikeRestaurantsCreateOrConnectWithoutRestaurantsInput[]
    createMany?: LikeRestaurantsCreateManyRestaurantsInputEnvelope
    connect?: LikeRestaurantsWhereUniqueInput | LikeRestaurantsWhereUniqueInput[]
  }

  export type RateRestaurantsUncheckedCreateNestedManyWithoutRestaurantsInput = {
    create?: XOR<RateRestaurantsCreateWithoutRestaurantsInput, RateRestaurantsUncheckedCreateWithoutRestaurantsInput> | RateRestaurantsCreateWithoutRestaurantsInput[] | RateRestaurantsUncheckedCreateWithoutRestaurantsInput[]
    connectOrCreate?: RateRestaurantsCreateOrConnectWithoutRestaurantsInput | RateRestaurantsCreateOrConnectWithoutRestaurantsInput[]
    createMany?: RateRestaurantsCreateManyRestaurantsInputEnvelope
    connect?: RateRestaurantsWhereUniqueInput | RateRestaurantsWhereUniqueInput[]
  }

  export type LikeRestaurantsUpdateManyWithoutRestaurantsNestedInput = {
    create?: XOR<LikeRestaurantsCreateWithoutRestaurantsInput, LikeRestaurantsUncheckedCreateWithoutRestaurantsInput> | LikeRestaurantsCreateWithoutRestaurantsInput[] | LikeRestaurantsUncheckedCreateWithoutRestaurantsInput[]
    connectOrCreate?: LikeRestaurantsCreateOrConnectWithoutRestaurantsInput | LikeRestaurantsCreateOrConnectWithoutRestaurantsInput[]
    upsert?: LikeRestaurantsUpsertWithWhereUniqueWithoutRestaurantsInput | LikeRestaurantsUpsertWithWhereUniqueWithoutRestaurantsInput[]
    createMany?: LikeRestaurantsCreateManyRestaurantsInputEnvelope
    set?: LikeRestaurantsWhereUniqueInput | LikeRestaurantsWhereUniqueInput[]
    disconnect?: LikeRestaurantsWhereUniqueInput | LikeRestaurantsWhereUniqueInput[]
    delete?: LikeRestaurantsWhereUniqueInput | LikeRestaurantsWhereUniqueInput[]
    connect?: LikeRestaurantsWhereUniqueInput | LikeRestaurantsWhereUniqueInput[]
    update?: LikeRestaurantsUpdateWithWhereUniqueWithoutRestaurantsInput | LikeRestaurantsUpdateWithWhereUniqueWithoutRestaurantsInput[]
    updateMany?: LikeRestaurantsUpdateManyWithWhereWithoutRestaurantsInput | LikeRestaurantsUpdateManyWithWhereWithoutRestaurantsInput[]
    deleteMany?: LikeRestaurantsScalarWhereInput | LikeRestaurantsScalarWhereInput[]
  }

  export type RateRestaurantsUpdateManyWithoutRestaurantsNestedInput = {
    create?: XOR<RateRestaurantsCreateWithoutRestaurantsInput, RateRestaurantsUncheckedCreateWithoutRestaurantsInput> | RateRestaurantsCreateWithoutRestaurantsInput[] | RateRestaurantsUncheckedCreateWithoutRestaurantsInput[]
    connectOrCreate?: RateRestaurantsCreateOrConnectWithoutRestaurantsInput | RateRestaurantsCreateOrConnectWithoutRestaurantsInput[]
    upsert?: RateRestaurantsUpsertWithWhereUniqueWithoutRestaurantsInput | RateRestaurantsUpsertWithWhereUniqueWithoutRestaurantsInput[]
    createMany?: RateRestaurantsCreateManyRestaurantsInputEnvelope
    set?: RateRestaurantsWhereUniqueInput | RateRestaurantsWhereUniqueInput[]
    disconnect?: RateRestaurantsWhereUniqueInput | RateRestaurantsWhereUniqueInput[]
    delete?: RateRestaurantsWhereUniqueInput | RateRestaurantsWhereUniqueInput[]
    connect?: RateRestaurantsWhereUniqueInput | RateRestaurantsWhereUniqueInput[]
    update?: RateRestaurantsUpdateWithWhereUniqueWithoutRestaurantsInput | RateRestaurantsUpdateWithWhereUniqueWithoutRestaurantsInput[]
    updateMany?: RateRestaurantsUpdateManyWithWhereWithoutRestaurantsInput | RateRestaurantsUpdateManyWithWhereWithoutRestaurantsInput[]
    deleteMany?: RateRestaurantsScalarWhereInput | RateRestaurantsScalarWhereInput[]
  }

  export type LikeRestaurantsUncheckedUpdateManyWithoutRestaurantsNestedInput = {
    create?: XOR<LikeRestaurantsCreateWithoutRestaurantsInput, LikeRestaurantsUncheckedCreateWithoutRestaurantsInput> | LikeRestaurantsCreateWithoutRestaurantsInput[] | LikeRestaurantsUncheckedCreateWithoutRestaurantsInput[]
    connectOrCreate?: LikeRestaurantsCreateOrConnectWithoutRestaurantsInput | LikeRestaurantsCreateOrConnectWithoutRestaurantsInput[]
    upsert?: LikeRestaurantsUpsertWithWhereUniqueWithoutRestaurantsInput | LikeRestaurantsUpsertWithWhereUniqueWithoutRestaurantsInput[]
    createMany?: LikeRestaurantsCreateManyRestaurantsInputEnvelope
    set?: LikeRestaurantsWhereUniqueInput | LikeRestaurantsWhereUniqueInput[]
    disconnect?: LikeRestaurantsWhereUniqueInput | LikeRestaurantsWhereUniqueInput[]
    delete?: LikeRestaurantsWhereUniqueInput | LikeRestaurantsWhereUniqueInput[]
    connect?: LikeRestaurantsWhereUniqueInput | LikeRestaurantsWhereUniqueInput[]
    update?: LikeRestaurantsUpdateWithWhereUniqueWithoutRestaurantsInput | LikeRestaurantsUpdateWithWhereUniqueWithoutRestaurantsInput[]
    updateMany?: LikeRestaurantsUpdateManyWithWhereWithoutRestaurantsInput | LikeRestaurantsUpdateManyWithWhereWithoutRestaurantsInput[]
    deleteMany?: LikeRestaurantsScalarWhereInput | LikeRestaurantsScalarWhereInput[]
  }

  export type RateRestaurantsUncheckedUpdateManyWithoutRestaurantsNestedInput = {
    create?: XOR<RateRestaurantsCreateWithoutRestaurantsInput, RateRestaurantsUncheckedCreateWithoutRestaurantsInput> | RateRestaurantsCreateWithoutRestaurantsInput[] | RateRestaurantsUncheckedCreateWithoutRestaurantsInput[]
    connectOrCreate?: RateRestaurantsCreateOrConnectWithoutRestaurantsInput | RateRestaurantsCreateOrConnectWithoutRestaurantsInput[]
    upsert?: RateRestaurantsUpsertWithWhereUniqueWithoutRestaurantsInput | RateRestaurantsUpsertWithWhereUniqueWithoutRestaurantsInput[]
    createMany?: RateRestaurantsCreateManyRestaurantsInputEnvelope
    set?: RateRestaurantsWhereUniqueInput | RateRestaurantsWhereUniqueInput[]
    disconnect?: RateRestaurantsWhereUniqueInput | RateRestaurantsWhereUniqueInput[]
    delete?: RateRestaurantsWhereUniqueInput | RateRestaurantsWhereUniqueInput[]
    connect?: RateRestaurantsWhereUniqueInput | RateRestaurantsWhereUniqueInput[]
    update?: RateRestaurantsUpdateWithWhereUniqueWithoutRestaurantsInput | RateRestaurantsUpdateWithWhereUniqueWithoutRestaurantsInput[]
    updateMany?: RateRestaurantsUpdateManyWithWhereWithoutRestaurantsInput | RateRestaurantsUpdateManyWithWhereWithoutRestaurantsInput[]
    deleteMany?: RateRestaurantsScalarWhereInput | RateRestaurantsScalarWhereInput[]
  }

  export type FoodsCreateNestedOneWithoutSubFoodsInput = {
    create?: XOR<FoodsCreateWithoutSubFoodsInput, FoodsUncheckedCreateWithoutSubFoodsInput>
    connectOrCreate?: FoodsCreateOrConnectWithoutSubFoodsInput
    connect?: FoodsWhereUniqueInput
  }

  export type FoodsUpdateOneWithoutSubFoodsNestedInput = {
    create?: XOR<FoodsCreateWithoutSubFoodsInput, FoodsUncheckedCreateWithoutSubFoodsInput>
    connectOrCreate?: FoodsCreateOrConnectWithoutSubFoodsInput
    upsert?: FoodsUpsertWithoutSubFoodsInput
    disconnect?: FoodsWhereInput | boolean
    delete?: FoodsWhereInput | boolean
    connect?: FoodsWhereUniqueInput
    update?: XOR<XOR<FoodsUpdateToOneWithWhereWithoutSubFoodsInput, FoodsUpdateWithoutSubFoodsInput>, FoodsUncheckedUpdateWithoutSubFoodsInput>
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    search?: string
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedBoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    search?: string
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedBoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedFloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }

  export type NestedFloatNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedFloatNullableFilter<$PrismaModel>
    _min?: NestedFloatNullableFilter<$PrismaModel>
    _max?: NestedFloatNullableFilter<$PrismaModel>
  }

  export type NestedIntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type NestedDateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | null
    notIn?: Date[] | string[] | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type NestedDateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | null
    notIn?: Date[] | string[] | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type LikeRestaurantsCreateWithoutUsersInput = {
    dateLike?: Date | string | null
    Restaurants: RestaurantsCreateNestedOneWithoutLikeRestaurantsInput
  }

  export type LikeRestaurantsUncheckedCreateWithoutUsersInput = {
    resId: number
    dateLike?: Date | string | null
  }

  export type LikeRestaurantsCreateOrConnectWithoutUsersInput = {
    where: LikeRestaurantsWhereUniqueInput
    create: XOR<LikeRestaurantsCreateWithoutUsersInput, LikeRestaurantsUncheckedCreateWithoutUsersInput>
  }

  export type LikeRestaurantsCreateManyUsersInputEnvelope = {
    data: LikeRestaurantsCreateManyUsersInput | LikeRestaurantsCreateManyUsersInput[]
    skipDuplicates?: boolean
  }

  export type OrdersCreateWithoutUsersInput = {
    amount?: number | null
    code?: string | null
    arrSubId?: string | null
    deletedBy?: number
    isDeleted?: boolean
    deletedAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
    Foods?: FoodsCreateNestedOneWithoutOrdersInput
  }

  export type OrdersUncheckedCreateWithoutUsersInput = {
    id?: number
    foodId?: number | null
    amount?: number | null
    code?: string | null
    arrSubId?: string | null
    deletedBy?: number
    isDeleted?: boolean
    deletedAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type OrdersCreateOrConnectWithoutUsersInput = {
    where: OrdersWhereUniqueInput
    create: XOR<OrdersCreateWithoutUsersInput, OrdersUncheckedCreateWithoutUsersInput>
  }

  export type OrdersCreateManyUsersInputEnvelope = {
    data: OrdersCreateManyUsersInput | OrdersCreateManyUsersInput[]
    skipDuplicates?: boolean
  }

  export type RateRestaurantsCreateWithoutUsersInput = {
    amount?: number | null
    dateRate?: Date | string | null
    Restaurants: RestaurantsCreateNestedOneWithoutRateRestaurantsInput
  }

  export type RateRestaurantsUncheckedCreateWithoutUsersInput = {
    resId: number
    amount?: number | null
    dateRate?: Date | string | null
  }

  export type RateRestaurantsCreateOrConnectWithoutUsersInput = {
    where: RateRestaurantsWhereUniqueInput
    create: XOR<RateRestaurantsCreateWithoutUsersInput, RateRestaurantsUncheckedCreateWithoutUsersInput>
  }

  export type RateRestaurantsCreateManyUsersInputEnvelope = {
    data: RateRestaurantsCreateManyUsersInput | RateRestaurantsCreateManyUsersInput[]
    skipDuplicates?: boolean
  }

  export type LikeRestaurantsUpsertWithWhereUniqueWithoutUsersInput = {
    where: LikeRestaurantsWhereUniqueInput
    update: XOR<LikeRestaurantsUpdateWithoutUsersInput, LikeRestaurantsUncheckedUpdateWithoutUsersInput>
    create: XOR<LikeRestaurantsCreateWithoutUsersInput, LikeRestaurantsUncheckedCreateWithoutUsersInput>
  }

  export type LikeRestaurantsUpdateWithWhereUniqueWithoutUsersInput = {
    where: LikeRestaurantsWhereUniqueInput
    data: XOR<LikeRestaurantsUpdateWithoutUsersInput, LikeRestaurantsUncheckedUpdateWithoutUsersInput>
  }

  export type LikeRestaurantsUpdateManyWithWhereWithoutUsersInput = {
    where: LikeRestaurantsScalarWhereInput
    data: XOR<LikeRestaurantsUpdateManyMutationInput, LikeRestaurantsUncheckedUpdateManyWithoutUsersInput>
  }

  export type LikeRestaurantsScalarWhereInput = {
    AND?: LikeRestaurantsScalarWhereInput | LikeRestaurantsScalarWhereInput[]
    OR?: LikeRestaurantsScalarWhereInput[]
    NOT?: LikeRestaurantsScalarWhereInput | LikeRestaurantsScalarWhereInput[]
    userId?: IntFilter<"LikeRestaurants"> | number
    resId?: IntFilter<"LikeRestaurants"> | number
    dateLike?: DateTimeNullableFilter<"LikeRestaurants"> | Date | string | null
  }

  export type OrdersUpsertWithWhereUniqueWithoutUsersInput = {
    where: OrdersWhereUniqueInput
    update: XOR<OrdersUpdateWithoutUsersInput, OrdersUncheckedUpdateWithoutUsersInput>
    create: XOR<OrdersCreateWithoutUsersInput, OrdersUncheckedCreateWithoutUsersInput>
  }

  export type OrdersUpdateWithWhereUniqueWithoutUsersInput = {
    where: OrdersWhereUniqueInput
    data: XOR<OrdersUpdateWithoutUsersInput, OrdersUncheckedUpdateWithoutUsersInput>
  }

  export type OrdersUpdateManyWithWhereWithoutUsersInput = {
    where: OrdersScalarWhereInput
    data: XOR<OrdersUpdateManyMutationInput, OrdersUncheckedUpdateManyWithoutUsersInput>
  }

  export type OrdersScalarWhereInput = {
    AND?: OrdersScalarWhereInput | OrdersScalarWhereInput[]
    OR?: OrdersScalarWhereInput[]
    NOT?: OrdersScalarWhereInput | OrdersScalarWhereInput[]
    id?: IntFilter<"Orders"> | number
    userId?: IntNullableFilter<"Orders"> | number | null
    foodId?: IntNullableFilter<"Orders"> | number | null
    amount?: IntNullableFilter<"Orders"> | number | null
    code?: StringNullableFilter<"Orders"> | string | null
    arrSubId?: StringNullableFilter<"Orders"> | string | null
    deletedBy?: IntFilter<"Orders"> | number
    isDeleted?: BoolFilter<"Orders"> | boolean
    deletedAt?: DateTimeFilter<"Orders"> | Date | string
    createdAt?: DateTimeFilter<"Orders"> | Date | string
    updatedAt?: DateTimeFilter<"Orders"> | Date | string
  }

  export type RateRestaurantsUpsertWithWhereUniqueWithoutUsersInput = {
    where: RateRestaurantsWhereUniqueInput
    update: XOR<RateRestaurantsUpdateWithoutUsersInput, RateRestaurantsUncheckedUpdateWithoutUsersInput>
    create: XOR<RateRestaurantsCreateWithoutUsersInput, RateRestaurantsUncheckedCreateWithoutUsersInput>
  }

  export type RateRestaurantsUpdateWithWhereUniqueWithoutUsersInput = {
    where: RateRestaurantsWhereUniqueInput
    data: XOR<RateRestaurantsUpdateWithoutUsersInput, RateRestaurantsUncheckedUpdateWithoutUsersInput>
  }

  export type RateRestaurantsUpdateManyWithWhereWithoutUsersInput = {
    where: RateRestaurantsScalarWhereInput
    data: XOR<RateRestaurantsUpdateManyMutationInput, RateRestaurantsUncheckedUpdateManyWithoutUsersInput>
  }

  export type RateRestaurantsScalarWhereInput = {
    AND?: RateRestaurantsScalarWhereInput | RateRestaurantsScalarWhereInput[]
    OR?: RateRestaurantsScalarWhereInput[]
    NOT?: RateRestaurantsScalarWhereInput | RateRestaurantsScalarWhereInput[]
    userId?: IntFilter<"RateRestaurants"> | number
    resId?: IntFilter<"RateRestaurants"> | number
    amount?: IntNullableFilter<"RateRestaurants"> | number | null
    dateRate?: DateTimeNullableFilter<"RateRestaurants"> | Date | string | null
  }

  export type FoodsCreateWithoutFoodTypesInput = {
    foodName?: string | null
    image?: string | null
    price?: number | null
    description?: string | null
    deletedBy?: number
    isDeleted?: boolean
    deletedAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
    Orders?: OrdersCreateNestedManyWithoutFoodsInput
    SubFoods?: SubFoodsCreateNestedManyWithoutFoodsInput
  }

  export type FoodsUncheckedCreateWithoutFoodTypesInput = {
    id?: number
    foodName?: string | null
    image?: string | null
    price?: number | null
    description?: string | null
    deletedBy?: number
    isDeleted?: boolean
    deletedAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
    Orders?: OrdersUncheckedCreateNestedManyWithoutFoodsInput
    SubFoods?: SubFoodsUncheckedCreateNestedManyWithoutFoodsInput
  }

  export type FoodsCreateOrConnectWithoutFoodTypesInput = {
    where: FoodsWhereUniqueInput
    create: XOR<FoodsCreateWithoutFoodTypesInput, FoodsUncheckedCreateWithoutFoodTypesInput>
  }

  export type FoodsCreateManyFoodTypesInputEnvelope = {
    data: FoodsCreateManyFoodTypesInput | FoodsCreateManyFoodTypesInput[]
    skipDuplicates?: boolean
  }

  export type FoodsUpsertWithWhereUniqueWithoutFoodTypesInput = {
    where: FoodsWhereUniqueInput
    update: XOR<FoodsUpdateWithoutFoodTypesInput, FoodsUncheckedUpdateWithoutFoodTypesInput>
    create: XOR<FoodsCreateWithoutFoodTypesInput, FoodsUncheckedCreateWithoutFoodTypesInput>
  }

  export type FoodsUpdateWithWhereUniqueWithoutFoodTypesInput = {
    where: FoodsWhereUniqueInput
    data: XOR<FoodsUpdateWithoutFoodTypesInput, FoodsUncheckedUpdateWithoutFoodTypesInput>
  }

  export type FoodsUpdateManyWithWhereWithoutFoodTypesInput = {
    where: FoodsScalarWhereInput
    data: XOR<FoodsUpdateManyMutationInput, FoodsUncheckedUpdateManyWithoutFoodTypesInput>
  }

  export type FoodsScalarWhereInput = {
    AND?: FoodsScalarWhereInput | FoodsScalarWhereInput[]
    OR?: FoodsScalarWhereInput[]
    NOT?: FoodsScalarWhereInput | FoodsScalarWhereInput[]
    id?: IntFilter<"Foods"> | number
    foodName?: StringNullableFilter<"Foods"> | string | null
    image?: StringNullableFilter<"Foods"> | string | null
    price?: FloatNullableFilter<"Foods"> | number | null
    description?: StringNullableFilter<"Foods"> | string | null
    typeId?: IntNullableFilter<"Foods"> | number | null
    deletedBy?: IntFilter<"Foods"> | number
    isDeleted?: BoolFilter<"Foods"> | boolean
    deletedAt?: DateTimeFilter<"Foods"> | Date | string
    createdAt?: DateTimeFilter<"Foods"> | Date | string
    updatedAt?: DateTimeFilter<"Foods"> | Date | string
  }

  export type FoodTypesCreateWithoutFoodsInput = {
    typeName?: string | null
    deletedBy?: number
    isDeleted?: boolean
    deletedAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type FoodTypesUncheckedCreateWithoutFoodsInput = {
    id?: number
    typeName?: string | null
    deletedBy?: number
    isDeleted?: boolean
    deletedAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type FoodTypesCreateOrConnectWithoutFoodsInput = {
    where: FoodTypesWhereUniqueInput
    create: XOR<FoodTypesCreateWithoutFoodsInput, FoodTypesUncheckedCreateWithoutFoodsInput>
  }

  export type OrdersCreateWithoutFoodsInput = {
    amount?: number | null
    code?: string | null
    arrSubId?: string | null
    deletedBy?: number
    isDeleted?: boolean
    deletedAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
    Users?: UsersCreateNestedOneWithoutOrdersInput
  }

  export type OrdersUncheckedCreateWithoutFoodsInput = {
    id?: number
    userId?: number | null
    amount?: number | null
    code?: string | null
    arrSubId?: string | null
    deletedBy?: number
    isDeleted?: boolean
    deletedAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type OrdersCreateOrConnectWithoutFoodsInput = {
    where: OrdersWhereUniqueInput
    create: XOR<OrdersCreateWithoutFoodsInput, OrdersUncheckedCreateWithoutFoodsInput>
  }

  export type OrdersCreateManyFoodsInputEnvelope = {
    data: OrdersCreateManyFoodsInput | OrdersCreateManyFoodsInput[]
    skipDuplicates?: boolean
  }

  export type SubFoodsCreateWithoutFoodsInput = {
    subName?: string | null
    subPrice?: number | null
    deletedBy?: number
    isDeleted?: boolean
    deletedAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type SubFoodsUncheckedCreateWithoutFoodsInput = {
    id?: number
    subName?: string | null
    subPrice?: number | null
    deletedBy?: number
    isDeleted?: boolean
    deletedAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type SubFoodsCreateOrConnectWithoutFoodsInput = {
    where: SubFoodsWhereUniqueInput
    create: XOR<SubFoodsCreateWithoutFoodsInput, SubFoodsUncheckedCreateWithoutFoodsInput>
  }

  export type SubFoodsCreateManyFoodsInputEnvelope = {
    data: SubFoodsCreateManyFoodsInput | SubFoodsCreateManyFoodsInput[]
    skipDuplicates?: boolean
  }

  export type FoodTypesUpsertWithoutFoodsInput = {
    update: XOR<FoodTypesUpdateWithoutFoodsInput, FoodTypesUncheckedUpdateWithoutFoodsInput>
    create: XOR<FoodTypesCreateWithoutFoodsInput, FoodTypesUncheckedCreateWithoutFoodsInput>
    where?: FoodTypesWhereInput
  }

  export type FoodTypesUpdateToOneWithWhereWithoutFoodsInput = {
    where?: FoodTypesWhereInput
    data: XOR<FoodTypesUpdateWithoutFoodsInput, FoodTypesUncheckedUpdateWithoutFoodsInput>
  }

  export type FoodTypesUpdateWithoutFoodsInput = {
    typeName?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FoodTypesUncheckedUpdateWithoutFoodsInput = {
    id?: IntFieldUpdateOperationsInput | number
    typeName?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OrdersUpsertWithWhereUniqueWithoutFoodsInput = {
    where: OrdersWhereUniqueInput
    update: XOR<OrdersUpdateWithoutFoodsInput, OrdersUncheckedUpdateWithoutFoodsInput>
    create: XOR<OrdersCreateWithoutFoodsInput, OrdersUncheckedCreateWithoutFoodsInput>
  }

  export type OrdersUpdateWithWhereUniqueWithoutFoodsInput = {
    where: OrdersWhereUniqueInput
    data: XOR<OrdersUpdateWithoutFoodsInput, OrdersUncheckedUpdateWithoutFoodsInput>
  }

  export type OrdersUpdateManyWithWhereWithoutFoodsInput = {
    where: OrdersScalarWhereInput
    data: XOR<OrdersUpdateManyMutationInput, OrdersUncheckedUpdateManyWithoutFoodsInput>
  }

  export type SubFoodsUpsertWithWhereUniqueWithoutFoodsInput = {
    where: SubFoodsWhereUniqueInput
    update: XOR<SubFoodsUpdateWithoutFoodsInput, SubFoodsUncheckedUpdateWithoutFoodsInput>
    create: XOR<SubFoodsCreateWithoutFoodsInput, SubFoodsUncheckedCreateWithoutFoodsInput>
  }

  export type SubFoodsUpdateWithWhereUniqueWithoutFoodsInput = {
    where: SubFoodsWhereUniqueInput
    data: XOR<SubFoodsUpdateWithoutFoodsInput, SubFoodsUncheckedUpdateWithoutFoodsInput>
  }

  export type SubFoodsUpdateManyWithWhereWithoutFoodsInput = {
    where: SubFoodsScalarWhereInput
    data: XOR<SubFoodsUpdateManyMutationInput, SubFoodsUncheckedUpdateManyWithoutFoodsInput>
  }

  export type SubFoodsScalarWhereInput = {
    AND?: SubFoodsScalarWhereInput | SubFoodsScalarWhereInput[]
    OR?: SubFoodsScalarWhereInput[]
    NOT?: SubFoodsScalarWhereInput | SubFoodsScalarWhereInput[]
    id?: IntFilter<"SubFoods"> | number
    subName?: StringNullableFilter<"SubFoods"> | string | null
    subPrice?: FloatNullableFilter<"SubFoods"> | number | null
    foodId?: IntNullableFilter<"SubFoods"> | number | null
    deletedBy?: IntFilter<"SubFoods"> | number
    isDeleted?: BoolFilter<"SubFoods"> | boolean
    deletedAt?: DateTimeFilter<"SubFoods"> | Date | string
    createdAt?: DateTimeFilter<"SubFoods"> | Date | string
    updatedAt?: DateTimeFilter<"SubFoods"> | Date | string
  }

  export type UsersCreateWithoutLikeRestaurantsInput = {
    fullName?: string | null
    email?: string | null
    password?: string | null
    deletedBy?: number
    isDeleted?: boolean
    deletedAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
    Orders?: OrdersCreateNestedManyWithoutUsersInput
    RateRestaurants?: RateRestaurantsCreateNestedManyWithoutUsersInput
  }

  export type UsersUncheckedCreateWithoutLikeRestaurantsInput = {
    id?: number
    fullName?: string | null
    email?: string | null
    password?: string | null
    deletedBy?: number
    isDeleted?: boolean
    deletedAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
    Orders?: OrdersUncheckedCreateNestedManyWithoutUsersInput
    RateRestaurants?: RateRestaurantsUncheckedCreateNestedManyWithoutUsersInput
  }

  export type UsersCreateOrConnectWithoutLikeRestaurantsInput = {
    where: UsersWhereUniqueInput
    create: XOR<UsersCreateWithoutLikeRestaurantsInput, UsersUncheckedCreateWithoutLikeRestaurantsInput>
  }

  export type RestaurantsCreateWithoutLikeRestaurantsInput = {
    resName?: string | null
    image?: string | null
    description?: string | null
    deletedBy?: number
    isDeleted?: boolean
    deletedAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
    RateRestaurants?: RateRestaurantsCreateNestedManyWithoutRestaurantsInput
  }

  export type RestaurantsUncheckedCreateWithoutLikeRestaurantsInput = {
    id?: number
    resName?: string | null
    image?: string | null
    description?: string | null
    deletedBy?: number
    isDeleted?: boolean
    deletedAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
    RateRestaurants?: RateRestaurantsUncheckedCreateNestedManyWithoutRestaurantsInput
  }

  export type RestaurantsCreateOrConnectWithoutLikeRestaurantsInput = {
    where: RestaurantsWhereUniqueInput
    create: XOR<RestaurantsCreateWithoutLikeRestaurantsInput, RestaurantsUncheckedCreateWithoutLikeRestaurantsInput>
  }

  export type UsersUpsertWithoutLikeRestaurantsInput = {
    update: XOR<UsersUpdateWithoutLikeRestaurantsInput, UsersUncheckedUpdateWithoutLikeRestaurantsInput>
    create: XOR<UsersCreateWithoutLikeRestaurantsInput, UsersUncheckedCreateWithoutLikeRestaurantsInput>
    where?: UsersWhereInput
  }

  export type UsersUpdateToOneWithWhereWithoutLikeRestaurantsInput = {
    where?: UsersWhereInput
    data: XOR<UsersUpdateWithoutLikeRestaurantsInput, UsersUncheckedUpdateWithoutLikeRestaurantsInput>
  }

  export type UsersUpdateWithoutLikeRestaurantsInput = {
    fullName?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    password?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    Orders?: OrdersUpdateManyWithoutUsersNestedInput
    RateRestaurants?: RateRestaurantsUpdateManyWithoutUsersNestedInput
  }

  export type UsersUncheckedUpdateWithoutLikeRestaurantsInput = {
    id?: IntFieldUpdateOperationsInput | number
    fullName?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    password?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    Orders?: OrdersUncheckedUpdateManyWithoutUsersNestedInput
    RateRestaurants?: RateRestaurantsUncheckedUpdateManyWithoutUsersNestedInput
  }

  export type RestaurantsUpsertWithoutLikeRestaurantsInput = {
    update: XOR<RestaurantsUpdateWithoutLikeRestaurantsInput, RestaurantsUncheckedUpdateWithoutLikeRestaurantsInput>
    create: XOR<RestaurantsCreateWithoutLikeRestaurantsInput, RestaurantsUncheckedCreateWithoutLikeRestaurantsInput>
    where?: RestaurantsWhereInput
  }

  export type RestaurantsUpdateToOneWithWhereWithoutLikeRestaurantsInput = {
    where?: RestaurantsWhereInput
    data: XOR<RestaurantsUpdateWithoutLikeRestaurantsInput, RestaurantsUncheckedUpdateWithoutLikeRestaurantsInput>
  }

  export type RestaurantsUpdateWithoutLikeRestaurantsInput = {
    resName?: NullableStringFieldUpdateOperationsInput | string | null
    image?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    RateRestaurants?: RateRestaurantsUpdateManyWithoutRestaurantsNestedInput
  }

  export type RestaurantsUncheckedUpdateWithoutLikeRestaurantsInput = {
    id?: IntFieldUpdateOperationsInput | number
    resName?: NullableStringFieldUpdateOperationsInput | string | null
    image?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    RateRestaurants?: RateRestaurantsUncheckedUpdateManyWithoutRestaurantsNestedInput
  }

  export type UsersCreateWithoutOrdersInput = {
    fullName?: string | null
    email?: string | null
    password?: string | null
    deletedBy?: number
    isDeleted?: boolean
    deletedAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
    LikeRestaurants?: LikeRestaurantsCreateNestedManyWithoutUsersInput
    RateRestaurants?: RateRestaurantsCreateNestedManyWithoutUsersInput
  }

  export type UsersUncheckedCreateWithoutOrdersInput = {
    id?: number
    fullName?: string | null
    email?: string | null
    password?: string | null
    deletedBy?: number
    isDeleted?: boolean
    deletedAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
    LikeRestaurants?: LikeRestaurantsUncheckedCreateNestedManyWithoutUsersInput
    RateRestaurants?: RateRestaurantsUncheckedCreateNestedManyWithoutUsersInput
  }

  export type UsersCreateOrConnectWithoutOrdersInput = {
    where: UsersWhereUniqueInput
    create: XOR<UsersCreateWithoutOrdersInput, UsersUncheckedCreateWithoutOrdersInput>
  }

  export type FoodsCreateWithoutOrdersInput = {
    foodName?: string | null
    image?: string | null
    price?: number | null
    description?: string | null
    deletedBy?: number
    isDeleted?: boolean
    deletedAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
    FoodTypes?: FoodTypesCreateNestedOneWithoutFoodsInput
    SubFoods?: SubFoodsCreateNestedManyWithoutFoodsInput
  }

  export type FoodsUncheckedCreateWithoutOrdersInput = {
    id?: number
    foodName?: string | null
    image?: string | null
    price?: number | null
    description?: string | null
    typeId?: number | null
    deletedBy?: number
    isDeleted?: boolean
    deletedAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
    SubFoods?: SubFoodsUncheckedCreateNestedManyWithoutFoodsInput
  }

  export type FoodsCreateOrConnectWithoutOrdersInput = {
    where: FoodsWhereUniqueInput
    create: XOR<FoodsCreateWithoutOrdersInput, FoodsUncheckedCreateWithoutOrdersInput>
  }

  export type UsersUpsertWithoutOrdersInput = {
    update: XOR<UsersUpdateWithoutOrdersInput, UsersUncheckedUpdateWithoutOrdersInput>
    create: XOR<UsersCreateWithoutOrdersInput, UsersUncheckedCreateWithoutOrdersInput>
    where?: UsersWhereInput
  }

  export type UsersUpdateToOneWithWhereWithoutOrdersInput = {
    where?: UsersWhereInput
    data: XOR<UsersUpdateWithoutOrdersInput, UsersUncheckedUpdateWithoutOrdersInput>
  }

  export type UsersUpdateWithoutOrdersInput = {
    fullName?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    password?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    LikeRestaurants?: LikeRestaurantsUpdateManyWithoutUsersNestedInput
    RateRestaurants?: RateRestaurantsUpdateManyWithoutUsersNestedInput
  }

  export type UsersUncheckedUpdateWithoutOrdersInput = {
    id?: IntFieldUpdateOperationsInput | number
    fullName?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    password?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    LikeRestaurants?: LikeRestaurantsUncheckedUpdateManyWithoutUsersNestedInput
    RateRestaurants?: RateRestaurantsUncheckedUpdateManyWithoutUsersNestedInput
  }

  export type FoodsUpsertWithoutOrdersInput = {
    update: XOR<FoodsUpdateWithoutOrdersInput, FoodsUncheckedUpdateWithoutOrdersInput>
    create: XOR<FoodsCreateWithoutOrdersInput, FoodsUncheckedCreateWithoutOrdersInput>
    where?: FoodsWhereInput
  }

  export type FoodsUpdateToOneWithWhereWithoutOrdersInput = {
    where?: FoodsWhereInput
    data: XOR<FoodsUpdateWithoutOrdersInput, FoodsUncheckedUpdateWithoutOrdersInput>
  }

  export type FoodsUpdateWithoutOrdersInput = {
    foodName?: NullableStringFieldUpdateOperationsInput | string | null
    image?: NullableStringFieldUpdateOperationsInput | string | null
    price?: NullableFloatFieldUpdateOperationsInput | number | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    FoodTypes?: FoodTypesUpdateOneWithoutFoodsNestedInput
    SubFoods?: SubFoodsUpdateManyWithoutFoodsNestedInput
  }

  export type FoodsUncheckedUpdateWithoutOrdersInput = {
    id?: IntFieldUpdateOperationsInput | number
    foodName?: NullableStringFieldUpdateOperationsInput | string | null
    image?: NullableStringFieldUpdateOperationsInput | string | null
    price?: NullableFloatFieldUpdateOperationsInput | number | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    typeId?: NullableIntFieldUpdateOperationsInput | number | null
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    SubFoods?: SubFoodsUncheckedUpdateManyWithoutFoodsNestedInput
  }

  export type UsersCreateWithoutRateRestaurantsInput = {
    fullName?: string | null
    email?: string | null
    password?: string | null
    deletedBy?: number
    isDeleted?: boolean
    deletedAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
    LikeRestaurants?: LikeRestaurantsCreateNestedManyWithoutUsersInput
    Orders?: OrdersCreateNestedManyWithoutUsersInput
  }

  export type UsersUncheckedCreateWithoutRateRestaurantsInput = {
    id?: number
    fullName?: string | null
    email?: string | null
    password?: string | null
    deletedBy?: number
    isDeleted?: boolean
    deletedAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
    LikeRestaurants?: LikeRestaurantsUncheckedCreateNestedManyWithoutUsersInput
    Orders?: OrdersUncheckedCreateNestedManyWithoutUsersInput
  }

  export type UsersCreateOrConnectWithoutRateRestaurantsInput = {
    where: UsersWhereUniqueInput
    create: XOR<UsersCreateWithoutRateRestaurantsInput, UsersUncheckedCreateWithoutRateRestaurantsInput>
  }

  export type RestaurantsCreateWithoutRateRestaurantsInput = {
    resName?: string | null
    image?: string | null
    description?: string | null
    deletedBy?: number
    isDeleted?: boolean
    deletedAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
    LikeRestaurants?: LikeRestaurantsCreateNestedManyWithoutRestaurantsInput
  }

  export type RestaurantsUncheckedCreateWithoutRateRestaurantsInput = {
    id?: number
    resName?: string | null
    image?: string | null
    description?: string | null
    deletedBy?: number
    isDeleted?: boolean
    deletedAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
    LikeRestaurants?: LikeRestaurantsUncheckedCreateNestedManyWithoutRestaurantsInput
  }

  export type RestaurantsCreateOrConnectWithoutRateRestaurantsInput = {
    where: RestaurantsWhereUniqueInput
    create: XOR<RestaurantsCreateWithoutRateRestaurantsInput, RestaurantsUncheckedCreateWithoutRateRestaurantsInput>
  }

  export type UsersUpsertWithoutRateRestaurantsInput = {
    update: XOR<UsersUpdateWithoutRateRestaurantsInput, UsersUncheckedUpdateWithoutRateRestaurantsInput>
    create: XOR<UsersCreateWithoutRateRestaurantsInput, UsersUncheckedCreateWithoutRateRestaurantsInput>
    where?: UsersWhereInput
  }

  export type UsersUpdateToOneWithWhereWithoutRateRestaurantsInput = {
    where?: UsersWhereInput
    data: XOR<UsersUpdateWithoutRateRestaurantsInput, UsersUncheckedUpdateWithoutRateRestaurantsInput>
  }

  export type UsersUpdateWithoutRateRestaurantsInput = {
    fullName?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    password?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    LikeRestaurants?: LikeRestaurantsUpdateManyWithoutUsersNestedInput
    Orders?: OrdersUpdateManyWithoutUsersNestedInput
  }

  export type UsersUncheckedUpdateWithoutRateRestaurantsInput = {
    id?: IntFieldUpdateOperationsInput | number
    fullName?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    password?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    LikeRestaurants?: LikeRestaurantsUncheckedUpdateManyWithoutUsersNestedInput
    Orders?: OrdersUncheckedUpdateManyWithoutUsersNestedInput
  }

  export type RestaurantsUpsertWithoutRateRestaurantsInput = {
    update: XOR<RestaurantsUpdateWithoutRateRestaurantsInput, RestaurantsUncheckedUpdateWithoutRateRestaurantsInput>
    create: XOR<RestaurantsCreateWithoutRateRestaurantsInput, RestaurantsUncheckedCreateWithoutRateRestaurantsInput>
    where?: RestaurantsWhereInput
  }

  export type RestaurantsUpdateToOneWithWhereWithoutRateRestaurantsInput = {
    where?: RestaurantsWhereInput
    data: XOR<RestaurantsUpdateWithoutRateRestaurantsInput, RestaurantsUncheckedUpdateWithoutRateRestaurantsInput>
  }

  export type RestaurantsUpdateWithoutRateRestaurantsInput = {
    resName?: NullableStringFieldUpdateOperationsInput | string | null
    image?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    LikeRestaurants?: LikeRestaurantsUpdateManyWithoutRestaurantsNestedInput
  }

  export type RestaurantsUncheckedUpdateWithoutRateRestaurantsInput = {
    id?: IntFieldUpdateOperationsInput | number
    resName?: NullableStringFieldUpdateOperationsInput | string | null
    image?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    LikeRestaurants?: LikeRestaurantsUncheckedUpdateManyWithoutRestaurantsNestedInput
  }

  export type LikeRestaurantsCreateWithoutRestaurantsInput = {
    dateLike?: Date | string | null
    Users: UsersCreateNestedOneWithoutLikeRestaurantsInput
  }

  export type LikeRestaurantsUncheckedCreateWithoutRestaurantsInput = {
    userId: number
    dateLike?: Date | string | null
  }

  export type LikeRestaurantsCreateOrConnectWithoutRestaurantsInput = {
    where: LikeRestaurantsWhereUniqueInput
    create: XOR<LikeRestaurantsCreateWithoutRestaurantsInput, LikeRestaurantsUncheckedCreateWithoutRestaurantsInput>
  }

  export type LikeRestaurantsCreateManyRestaurantsInputEnvelope = {
    data: LikeRestaurantsCreateManyRestaurantsInput | LikeRestaurantsCreateManyRestaurantsInput[]
    skipDuplicates?: boolean
  }

  export type RateRestaurantsCreateWithoutRestaurantsInput = {
    amount?: number | null
    dateRate?: Date | string | null
    Users: UsersCreateNestedOneWithoutRateRestaurantsInput
  }

  export type RateRestaurantsUncheckedCreateWithoutRestaurantsInput = {
    userId: number
    amount?: number | null
    dateRate?: Date | string | null
  }

  export type RateRestaurantsCreateOrConnectWithoutRestaurantsInput = {
    where: RateRestaurantsWhereUniqueInput
    create: XOR<RateRestaurantsCreateWithoutRestaurantsInput, RateRestaurantsUncheckedCreateWithoutRestaurantsInput>
  }

  export type RateRestaurantsCreateManyRestaurantsInputEnvelope = {
    data: RateRestaurantsCreateManyRestaurantsInput | RateRestaurantsCreateManyRestaurantsInput[]
    skipDuplicates?: boolean
  }

  export type LikeRestaurantsUpsertWithWhereUniqueWithoutRestaurantsInput = {
    where: LikeRestaurantsWhereUniqueInput
    update: XOR<LikeRestaurantsUpdateWithoutRestaurantsInput, LikeRestaurantsUncheckedUpdateWithoutRestaurantsInput>
    create: XOR<LikeRestaurantsCreateWithoutRestaurantsInput, LikeRestaurantsUncheckedCreateWithoutRestaurantsInput>
  }

  export type LikeRestaurantsUpdateWithWhereUniqueWithoutRestaurantsInput = {
    where: LikeRestaurantsWhereUniqueInput
    data: XOR<LikeRestaurantsUpdateWithoutRestaurantsInput, LikeRestaurantsUncheckedUpdateWithoutRestaurantsInput>
  }

  export type LikeRestaurantsUpdateManyWithWhereWithoutRestaurantsInput = {
    where: LikeRestaurantsScalarWhereInput
    data: XOR<LikeRestaurantsUpdateManyMutationInput, LikeRestaurantsUncheckedUpdateManyWithoutRestaurantsInput>
  }

  export type RateRestaurantsUpsertWithWhereUniqueWithoutRestaurantsInput = {
    where: RateRestaurantsWhereUniqueInput
    update: XOR<RateRestaurantsUpdateWithoutRestaurantsInput, RateRestaurantsUncheckedUpdateWithoutRestaurantsInput>
    create: XOR<RateRestaurantsCreateWithoutRestaurantsInput, RateRestaurantsUncheckedCreateWithoutRestaurantsInput>
  }

  export type RateRestaurantsUpdateWithWhereUniqueWithoutRestaurantsInput = {
    where: RateRestaurantsWhereUniqueInput
    data: XOR<RateRestaurantsUpdateWithoutRestaurantsInput, RateRestaurantsUncheckedUpdateWithoutRestaurantsInput>
  }

  export type RateRestaurantsUpdateManyWithWhereWithoutRestaurantsInput = {
    where: RateRestaurantsScalarWhereInput
    data: XOR<RateRestaurantsUpdateManyMutationInput, RateRestaurantsUncheckedUpdateManyWithoutRestaurantsInput>
  }

  export type FoodsCreateWithoutSubFoodsInput = {
    foodName?: string | null
    image?: string | null
    price?: number | null
    description?: string | null
    deletedBy?: number
    isDeleted?: boolean
    deletedAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
    FoodTypes?: FoodTypesCreateNestedOneWithoutFoodsInput
    Orders?: OrdersCreateNestedManyWithoutFoodsInput
  }

  export type FoodsUncheckedCreateWithoutSubFoodsInput = {
    id?: number
    foodName?: string | null
    image?: string | null
    price?: number | null
    description?: string | null
    typeId?: number | null
    deletedBy?: number
    isDeleted?: boolean
    deletedAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
    Orders?: OrdersUncheckedCreateNestedManyWithoutFoodsInput
  }

  export type FoodsCreateOrConnectWithoutSubFoodsInput = {
    where: FoodsWhereUniqueInput
    create: XOR<FoodsCreateWithoutSubFoodsInput, FoodsUncheckedCreateWithoutSubFoodsInput>
  }

  export type FoodsUpsertWithoutSubFoodsInput = {
    update: XOR<FoodsUpdateWithoutSubFoodsInput, FoodsUncheckedUpdateWithoutSubFoodsInput>
    create: XOR<FoodsCreateWithoutSubFoodsInput, FoodsUncheckedCreateWithoutSubFoodsInput>
    where?: FoodsWhereInput
  }

  export type FoodsUpdateToOneWithWhereWithoutSubFoodsInput = {
    where?: FoodsWhereInput
    data: XOR<FoodsUpdateWithoutSubFoodsInput, FoodsUncheckedUpdateWithoutSubFoodsInput>
  }

  export type FoodsUpdateWithoutSubFoodsInput = {
    foodName?: NullableStringFieldUpdateOperationsInput | string | null
    image?: NullableStringFieldUpdateOperationsInput | string | null
    price?: NullableFloatFieldUpdateOperationsInput | number | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    FoodTypes?: FoodTypesUpdateOneWithoutFoodsNestedInput
    Orders?: OrdersUpdateManyWithoutFoodsNestedInput
  }

  export type FoodsUncheckedUpdateWithoutSubFoodsInput = {
    id?: IntFieldUpdateOperationsInput | number
    foodName?: NullableStringFieldUpdateOperationsInput | string | null
    image?: NullableStringFieldUpdateOperationsInput | string | null
    price?: NullableFloatFieldUpdateOperationsInput | number | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    typeId?: NullableIntFieldUpdateOperationsInput | number | null
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    Orders?: OrdersUncheckedUpdateManyWithoutFoodsNestedInput
  }

  export type LikeRestaurantsCreateManyUsersInput = {
    resId: number
    dateLike?: Date | string | null
  }

  export type OrdersCreateManyUsersInput = {
    id?: number
    foodId?: number | null
    amount?: number | null
    code?: string | null
    arrSubId?: string | null
    deletedBy?: number
    isDeleted?: boolean
    deletedAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type RateRestaurantsCreateManyUsersInput = {
    resId: number
    amount?: number | null
    dateRate?: Date | string | null
  }

  export type LikeRestaurantsUpdateWithoutUsersInput = {
    dateLike?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    Restaurants?: RestaurantsUpdateOneRequiredWithoutLikeRestaurantsNestedInput
  }

  export type LikeRestaurantsUncheckedUpdateWithoutUsersInput = {
    resId?: IntFieldUpdateOperationsInput | number
    dateLike?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type LikeRestaurantsUncheckedUpdateManyWithoutUsersInput = {
    resId?: IntFieldUpdateOperationsInput | number
    dateLike?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type OrdersUpdateWithoutUsersInput = {
    amount?: NullableIntFieldUpdateOperationsInput | number | null
    code?: NullableStringFieldUpdateOperationsInput | string | null
    arrSubId?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    Foods?: FoodsUpdateOneWithoutOrdersNestedInput
  }

  export type OrdersUncheckedUpdateWithoutUsersInput = {
    id?: IntFieldUpdateOperationsInput | number
    foodId?: NullableIntFieldUpdateOperationsInput | number | null
    amount?: NullableIntFieldUpdateOperationsInput | number | null
    code?: NullableStringFieldUpdateOperationsInput | string | null
    arrSubId?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OrdersUncheckedUpdateManyWithoutUsersInput = {
    id?: IntFieldUpdateOperationsInput | number
    foodId?: NullableIntFieldUpdateOperationsInput | number | null
    amount?: NullableIntFieldUpdateOperationsInput | number | null
    code?: NullableStringFieldUpdateOperationsInput | string | null
    arrSubId?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RateRestaurantsUpdateWithoutUsersInput = {
    amount?: NullableIntFieldUpdateOperationsInput | number | null
    dateRate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    Restaurants?: RestaurantsUpdateOneRequiredWithoutRateRestaurantsNestedInput
  }

  export type RateRestaurantsUncheckedUpdateWithoutUsersInput = {
    resId?: IntFieldUpdateOperationsInput | number
    amount?: NullableIntFieldUpdateOperationsInput | number | null
    dateRate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type RateRestaurantsUncheckedUpdateManyWithoutUsersInput = {
    resId?: IntFieldUpdateOperationsInput | number
    amount?: NullableIntFieldUpdateOperationsInput | number | null
    dateRate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type FoodsCreateManyFoodTypesInput = {
    id?: number
    foodName?: string | null
    image?: string | null
    price?: number | null
    description?: string | null
    deletedBy?: number
    isDeleted?: boolean
    deletedAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type FoodsUpdateWithoutFoodTypesInput = {
    foodName?: NullableStringFieldUpdateOperationsInput | string | null
    image?: NullableStringFieldUpdateOperationsInput | string | null
    price?: NullableFloatFieldUpdateOperationsInput | number | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    Orders?: OrdersUpdateManyWithoutFoodsNestedInput
    SubFoods?: SubFoodsUpdateManyWithoutFoodsNestedInput
  }

  export type FoodsUncheckedUpdateWithoutFoodTypesInput = {
    id?: IntFieldUpdateOperationsInput | number
    foodName?: NullableStringFieldUpdateOperationsInput | string | null
    image?: NullableStringFieldUpdateOperationsInput | string | null
    price?: NullableFloatFieldUpdateOperationsInput | number | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    Orders?: OrdersUncheckedUpdateManyWithoutFoodsNestedInput
    SubFoods?: SubFoodsUncheckedUpdateManyWithoutFoodsNestedInput
  }

  export type FoodsUncheckedUpdateManyWithoutFoodTypesInput = {
    id?: IntFieldUpdateOperationsInput | number
    foodName?: NullableStringFieldUpdateOperationsInput | string | null
    image?: NullableStringFieldUpdateOperationsInput | string | null
    price?: NullableFloatFieldUpdateOperationsInput | number | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OrdersCreateManyFoodsInput = {
    id?: number
    userId?: number | null
    amount?: number | null
    code?: string | null
    arrSubId?: string | null
    deletedBy?: number
    isDeleted?: boolean
    deletedAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type SubFoodsCreateManyFoodsInput = {
    id?: number
    subName?: string | null
    subPrice?: number | null
    deletedBy?: number
    isDeleted?: boolean
    deletedAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type OrdersUpdateWithoutFoodsInput = {
    amount?: NullableIntFieldUpdateOperationsInput | number | null
    code?: NullableStringFieldUpdateOperationsInput | string | null
    arrSubId?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    Users?: UsersUpdateOneWithoutOrdersNestedInput
  }

  export type OrdersUncheckedUpdateWithoutFoodsInput = {
    id?: IntFieldUpdateOperationsInput | number
    userId?: NullableIntFieldUpdateOperationsInput | number | null
    amount?: NullableIntFieldUpdateOperationsInput | number | null
    code?: NullableStringFieldUpdateOperationsInput | string | null
    arrSubId?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OrdersUncheckedUpdateManyWithoutFoodsInput = {
    id?: IntFieldUpdateOperationsInput | number
    userId?: NullableIntFieldUpdateOperationsInput | number | null
    amount?: NullableIntFieldUpdateOperationsInput | number | null
    code?: NullableStringFieldUpdateOperationsInput | string | null
    arrSubId?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SubFoodsUpdateWithoutFoodsInput = {
    subName?: NullableStringFieldUpdateOperationsInput | string | null
    subPrice?: NullableFloatFieldUpdateOperationsInput | number | null
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SubFoodsUncheckedUpdateWithoutFoodsInput = {
    id?: IntFieldUpdateOperationsInput | number
    subName?: NullableStringFieldUpdateOperationsInput | string | null
    subPrice?: NullableFloatFieldUpdateOperationsInput | number | null
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SubFoodsUncheckedUpdateManyWithoutFoodsInput = {
    id?: IntFieldUpdateOperationsInput | number
    subName?: NullableStringFieldUpdateOperationsInput | string | null
    subPrice?: NullableFloatFieldUpdateOperationsInput | number | null
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type LikeRestaurantsCreateManyRestaurantsInput = {
    userId: number
    dateLike?: Date | string | null
  }

  export type RateRestaurantsCreateManyRestaurantsInput = {
    userId: number
    amount?: number | null
    dateRate?: Date | string | null
  }

  export type LikeRestaurantsUpdateWithoutRestaurantsInput = {
    dateLike?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    Users?: UsersUpdateOneRequiredWithoutLikeRestaurantsNestedInput
  }

  export type LikeRestaurantsUncheckedUpdateWithoutRestaurantsInput = {
    userId?: IntFieldUpdateOperationsInput | number
    dateLike?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type LikeRestaurantsUncheckedUpdateManyWithoutRestaurantsInput = {
    userId?: IntFieldUpdateOperationsInput | number
    dateLike?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type RateRestaurantsUpdateWithoutRestaurantsInput = {
    amount?: NullableIntFieldUpdateOperationsInput | number | null
    dateRate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    Users?: UsersUpdateOneRequiredWithoutRateRestaurantsNestedInput
  }

  export type RateRestaurantsUncheckedUpdateWithoutRestaurantsInput = {
    userId?: IntFieldUpdateOperationsInput | number
    amount?: NullableIntFieldUpdateOperationsInput | number | null
    dateRate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type RateRestaurantsUncheckedUpdateManyWithoutRestaurantsInput = {
    userId?: IntFieldUpdateOperationsInput | number
    amount?: NullableIntFieldUpdateOperationsInput | number | null
    dateRate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }



  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}