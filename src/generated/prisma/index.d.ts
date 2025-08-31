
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
 * Model Project
 * 
 */
export type Project = $Result.DefaultSelection<Prisma.$ProjectPayload>
/**
 * Model User
 * 
 */
export type User = $Result.DefaultSelection<Prisma.$UserPayload>
/**
 * Model FileVersion
 * 
 */
export type FileVersion = $Result.DefaultSelection<Prisma.$FileVersionPayload>
/**
 * Model ProjectChatMessages
 * 
 */
export type ProjectChatMessages = $Result.DefaultSelection<Prisma.$ProjectChatMessagesPayload>
/**
 * Model ProjectDB
 * 
 */
export type ProjectDB = $Result.DefaultSelection<Prisma.$ProjectDBPayload>
/**
 * Model ProjectS3Service
 * 
 */
export type ProjectS3Service = $Result.DefaultSelection<Prisma.$ProjectS3ServicePayload>
/**
 * Model ProjectSandbox
 * 
 */
export type ProjectSandbox = $Result.DefaultSelection<Prisma.$ProjectSandboxPayload>
/**
 * Model checkpoint_blobs
 * 
 */
export type checkpoint_blobs = $Result.DefaultSelection<Prisma.$checkpoint_blobsPayload>
/**
 * Model checkpoint_migrations
 * 
 */
export type checkpoint_migrations = $Result.DefaultSelection<Prisma.$checkpoint_migrationsPayload>
/**
 * Model checkpoint_writes
 * 
 */
export type checkpoint_writes = $Result.DefaultSelection<Prisma.$checkpoint_writesPayload>
/**
 * Model checkpoints
 * 
 */
export type checkpoints = $Result.DefaultSelection<Prisma.$checkpointsPayload>

/**
 * Enums
 */
export namespace $Enums {
  export const MessageRole: {
  USER: 'USER',
  ASSISTANT: 'ASSISTANT'
};

export type MessageRole = (typeof MessageRole)[keyof typeof MessageRole]


export const MessageType: {
  USER_QUERY: 'USER_QUERY',
  ASSISTANT_RESPONSE: 'ASSISTANT_RESPONSE'
};

export type MessageType = (typeof MessageType)[keyof typeof MessageType]


export const SandboxStatus: {
  NEED_SETUP: 'NEED_SETUP',
  READY: 'READY',
  EXPIRED: 'EXPIRED',
  ERROR: 'ERROR'
};

export type SandboxStatus = (typeof SandboxStatus)[keyof typeof SandboxStatus]

}

export type MessageRole = $Enums.MessageRole

export const MessageRole: typeof $Enums.MessageRole

export type MessageType = $Enums.MessageType

export const MessageType: typeof $Enums.MessageType

export type SandboxStatus = $Enums.SandboxStatus

export const SandboxStatus: typeof $Enums.SandboxStatus

/**
 * ##  Prisma Client ʲˢ
 * 
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more Projects
 * const projects = await prisma.project.findMany()
 * ```
 *
 * 
 * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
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
   * // Fetch zero or more Projects
   * const projects = await prisma.project.findMany()
   * ```
   *
   * 
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): void;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

  /**
   * Add a middleware
   * @deprecated since 4.16.0. For new code, prefer client extensions instead.
   * @see https://pris.ly/d/extensions
   */
  $use(cb: Prisma.Middleware): void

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


  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb, ExtArgs>

      /**
   * `prisma.project`: Exposes CRUD operations for the **Project** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Projects
    * const projects = await prisma.project.findMany()
    * ```
    */
  get project(): Prisma.ProjectDelegate<ExtArgs>;

  /**
   * `prisma.user`: Exposes CRUD operations for the **User** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Users
    * const users = await prisma.user.findMany()
    * ```
    */
  get user(): Prisma.UserDelegate<ExtArgs>;

  /**
   * `prisma.fileVersion`: Exposes CRUD operations for the **FileVersion** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more FileVersions
    * const fileVersions = await prisma.fileVersion.findMany()
    * ```
    */
  get fileVersion(): Prisma.FileVersionDelegate<ExtArgs>;

  /**
   * `prisma.projectChatMessages`: Exposes CRUD operations for the **ProjectChatMessages** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ProjectChatMessages
    * const projectChatMessages = await prisma.projectChatMessages.findMany()
    * ```
    */
  get projectChatMessages(): Prisma.ProjectChatMessagesDelegate<ExtArgs>;

  /**
   * `prisma.projectDB`: Exposes CRUD operations for the **ProjectDB** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ProjectDBS
    * const projectDBS = await prisma.projectDB.findMany()
    * ```
    */
  get projectDB(): Prisma.ProjectDBDelegate<ExtArgs>;

  /**
   * `prisma.projectS3Service`: Exposes CRUD operations for the **ProjectS3Service** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ProjectS3Services
    * const projectS3Services = await prisma.projectS3Service.findMany()
    * ```
    */
  get projectS3Service(): Prisma.ProjectS3ServiceDelegate<ExtArgs>;

  /**
   * `prisma.projectSandbox`: Exposes CRUD operations for the **ProjectSandbox** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ProjectSandboxes
    * const projectSandboxes = await prisma.projectSandbox.findMany()
    * ```
    */
  get projectSandbox(): Prisma.ProjectSandboxDelegate<ExtArgs>;

  /**
   * `prisma.checkpoint_blobs`: Exposes CRUD operations for the **checkpoint_blobs** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Checkpoint_blobs
    * const checkpoint_blobs = await prisma.checkpoint_blobs.findMany()
    * ```
    */
  get checkpoint_blobs(): Prisma.checkpoint_blobsDelegate<ExtArgs>;

  /**
   * `prisma.checkpoint_migrations`: Exposes CRUD operations for the **checkpoint_migrations** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Checkpoint_migrations
    * const checkpoint_migrations = await prisma.checkpoint_migrations.findMany()
    * ```
    */
  get checkpoint_migrations(): Prisma.checkpoint_migrationsDelegate<ExtArgs>;

  /**
   * `prisma.checkpoint_writes`: Exposes CRUD operations for the **checkpoint_writes** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Checkpoint_writes
    * const checkpoint_writes = await prisma.checkpoint_writes.findMany()
    * ```
    */
  get checkpoint_writes(): Prisma.checkpoint_writesDelegate<ExtArgs>;

  /**
   * `prisma.checkpoints`: Exposes CRUD operations for the **checkpoints** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Checkpoints
    * const checkpoints = await prisma.checkpoints.findMany()
    * ```
    */
  get checkpoints(): Prisma.checkpointsDelegate<ExtArgs>;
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
  export import NotFoundError = runtime.NotFoundError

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
   * Prisma Client JS version: 5.22.0
   * Query Engine version: 605197351a3c8bdd595af2d2a9bc3025bca48ea2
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
      | {[P in keyof O as P extends K ? K : never]-?: O[P]} & O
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
    Project: 'Project',
    User: 'User',
    FileVersion: 'FileVersion',
    ProjectChatMessages: 'ProjectChatMessages',
    ProjectDB: 'ProjectDB',
    ProjectS3Service: 'ProjectS3Service',
    ProjectSandbox: 'ProjectSandbox',
    checkpoint_blobs: 'checkpoint_blobs',
    checkpoint_migrations: 'checkpoint_migrations',
    checkpoint_writes: 'checkpoint_writes',
    checkpoints: 'checkpoints'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]


  export type Datasources = {
    db?: Datasource
  }

  interface TypeMapCb extends $Utils.Fn<{extArgs: $Extensions.InternalArgs, clientOptions: PrismaClientOptions }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], this['params']['clientOptions']>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, ClientOptions = {}> = {
    meta: {
      modelProps: "project" | "user" | "fileVersion" | "projectChatMessages" | "projectDB" | "projectS3Service" | "projectSandbox" | "checkpoint_blobs" | "checkpoint_migrations" | "checkpoint_writes" | "checkpoints"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      Project: {
        payload: Prisma.$ProjectPayload<ExtArgs>
        fields: Prisma.ProjectFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ProjectFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ProjectFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectPayload>
          }
          findFirst: {
            args: Prisma.ProjectFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ProjectFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectPayload>
          }
          findMany: {
            args: Prisma.ProjectFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectPayload>[]
          }
          create: {
            args: Prisma.ProjectCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectPayload>
          }
          createMany: {
            args: Prisma.ProjectCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ProjectCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectPayload>[]
          }
          delete: {
            args: Prisma.ProjectDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectPayload>
          }
          update: {
            args: Prisma.ProjectUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectPayload>
          }
          deleteMany: {
            args: Prisma.ProjectDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ProjectUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.ProjectUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectPayload>
          }
          aggregate: {
            args: Prisma.ProjectAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateProject>
          }
          groupBy: {
            args: Prisma.ProjectGroupByArgs<ExtArgs>
            result: $Utils.Optional<ProjectGroupByOutputType>[]
          }
          count: {
            args: Prisma.ProjectCountArgs<ExtArgs>
            result: $Utils.Optional<ProjectCountAggregateOutputType> | number
          }
        }
      }
      User: {
        payload: Prisma.$UserPayload<ExtArgs>
        fields: Prisma.UserFieldRefs
        operations: {
          findUnique: {
            args: Prisma.UserFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.UserFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          findFirst: {
            args: Prisma.UserFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.UserFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          findMany: {
            args: Prisma.UserFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          create: {
            args: Prisma.UserCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          createMany: {
            args: Prisma.UserCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.UserCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          delete: {
            args: Prisma.UserDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          update: {
            args: Prisma.UserUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          deleteMany: {
            args: Prisma.UserDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.UserUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.UserUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          aggregate: {
            args: Prisma.UserAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateUser>
          }
          groupBy: {
            args: Prisma.UserGroupByArgs<ExtArgs>
            result: $Utils.Optional<UserGroupByOutputType>[]
          }
          count: {
            args: Prisma.UserCountArgs<ExtArgs>
            result: $Utils.Optional<UserCountAggregateOutputType> | number
          }
        }
      }
      FileVersion: {
        payload: Prisma.$FileVersionPayload<ExtArgs>
        fields: Prisma.FileVersionFieldRefs
        operations: {
          findUnique: {
            args: Prisma.FileVersionFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FileVersionPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.FileVersionFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FileVersionPayload>
          }
          findFirst: {
            args: Prisma.FileVersionFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FileVersionPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.FileVersionFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FileVersionPayload>
          }
          findMany: {
            args: Prisma.FileVersionFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FileVersionPayload>[]
          }
          create: {
            args: Prisma.FileVersionCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FileVersionPayload>
          }
          createMany: {
            args: Prisma.FileVersionCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.FileVersionCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FileVersionPayload>[]
          }
          delete: {
            args: Prisma.FileVersionDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FileVersionPayload>
          }
          update: {
            args: Prisma.FileVersionUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FileVersionPayload>
          }
          deleteMany: {
            args: Prisma.FileVersionDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.FileVersionUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.FileVersionUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FileVersionPayload>
          }
          aggregate: {
            args: Prisma.FileVersionAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateFileVersion>
          }
          groupBy: {
            args: Prisma.FileVersionGroupByArgs<ExtArgs>
            result: $Utils.Optional<FileVersionGroupByOutputType>[]
          }
          count: {
            args: Prisma.FileVersionCountArgs<ExtArgs>
            result: $Utils.Optional<FileVersionCountAggregateOutputType> | number
          }
        }
      }
      ProjectChatMessages: {
        payload: Prisma.$ProjectChatMessagesPayload<ExtArgs>
        fields: Prisma.ProjectChatMessagesFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ProjectChatMessagesFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectChatMessagesPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ProjectChatMessagesFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectChatMessagesPayload>
          }
          findFirst: {
            args: Prisma.ProjectChatMessagesFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectChatMessagesPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ProjectChatMessagesFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectChatMessagesPayload>
          }
          findMany: {
            args: Prisma.ProjectChatMessagesFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectChatMessagesPayload>[]
          }
          create: {
            args: Prisma.ProjectChatMessagesCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectChatMessagesPayload>
          }
          createMany: {
            args: Prisma.ProjectChatMessagesCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ProjectChatMessagesCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectChatMessagesPayload>[]
          }
          delete: {
            args: Prisma.ProjectChatMessagesDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectChatMessagesPayload>
          }
          update: {
            args: Prisma.ProjectChatMessagesUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectChatMessagesPayload>
          }
          deleteMany: {
            args: Prisma.ProjectChatMessagesDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ProjectChatMessagesUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.ProjectChatMessagesUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectChatMessagesPayload>
          }
          aggregate: {
            args: Prisma.ProjectChatMessagesAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateProjectChatMessages>
          }
          groupBy: {
            args: Prisma.ProjectChatMessagesGroupByArgs<ExtArgs>
            result: $Utils.Optional<ProjectChatMessagesGroupByOutputType>[]
          }
          count: {
            args: Prisma.ProjectChatMessagesCountArgs<ExtArgs>
            result: $Utils.Optional<ProjectChatMessagesCountAggregateOutputType> | number
          }
        }
      }
      ProjectDB: {
        payload: Prisma.$ProjectDBPayload<ExtArgs>
        fields: Prisma.ProjectDBFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ProjectDBFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectDBPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ProjectDBFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectDBPayload>
          }
          findFirst: {
            args: Prisma.ProjectDBFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectDBPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ProjectDBFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectDBPayload>
          }
          findMany: {
            args: Prisma.ProjectDBFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectDBPayload>[]
          }
          create: {
            args: Prisma.ProjectDBCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectDBPayload>
          }
          createMany: {
            args: Prisma.ProjectDBCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ProjectDBCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectDBPayload>[]
          }
          delete: {
            args: Prisma.ProjectDBDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectDBPayload>
          }
          update: {
            args: Prisma.ProjectDBUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectDBPayload>
          }
          deleteMany: {
            args: Prisma.ProjectDBDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ProjectDBUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.ProjectDBUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectDBPayload>
          }
          aggregate: {
            args: Prisma.ProjectDBAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateProjectDB>
          }
          groupBy: {
            args: Prisma.ProjectDBGroupByArgs<ExtArgs>
            result: $Utils.Optional<ProjectDBGroupByOutputType>[]
          }
          count: {
            args: Prisma.ProjectDBCountArgs<ExtArgs>
            result: $Utils.Optional<ProjectDBCountAggregateOutputType> | number
          }
        }
      }
      ProjectS3Service: {
        payload: Prisma.$ProjectS3ServicePayload<ExtArgs>
        fields: Prisma.ProjectS3ServiceFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ProjectS3ServiceFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectS3ServicePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ProjectS3ServiceFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectS3ServicePayload>
          }
          findFirst: {
            args: Prisma.ProjectS3ServiceFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectS3ServicePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ProjectS3ServiceFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectS3ServicePayload>
          }
          findMany: {
            args: Prisma.ProjectS3ServiceFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectS3ServicePayload>[]
          }
          create: {
            args: Prisma.ProjectS3ServiceCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectS3ServicePayload>
          }
          createMany: {
            args: Prisma.ProjectS3ServiceCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ProjectS3ServiceCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectS3ServicePayload>[]
          }
          delete: {
            args: Prisma.ProjectS3ServiceDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectS3ServicePayload>
          }
          update: {
            args: Prisma.ProjectS3ServiceUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectS3ServicePayload>
          }
          deleteMany: {
            args: Prisma.ProjectS3ServiceDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ProjectS3ServiceUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.ProjectS3ServiceUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectS3ServicePayload>
          }
          aggregate: {
            args: Prisma.ProjectS3ServiceAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateProjectS3Service>
          }
          groupBy: {
            args: Prisma.ProjectS3ServiceGroupByArgs<ExtArgs>
            result: $Utils.Optional<ProjectS3ServiceGroupByOutputType>[]
          }
          count: {
            args: Prisma.ProjectS3ServiceCountArgs<ExtArgs>
            result: $Utils.Optional<ProjectS3ServiceCountAggregateOutputType> | number
          }
        }
      }
      ProjectSandbox: {
        payload: Prisma.$ProjectSandboxPayload<ExtArgs>
        fields: Prisma.ProjectSandboxFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ProjectSandboxFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectSandboxPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ProjectSandboxFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectSandboxPayload>
          }
          findFirst: {
            args: Prisma.ProjectSandboxFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectSandboxPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ProjectSandboxFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectSandboxPayload>
          }
          findMany: {
            args: Prisma.ProjectSandboxFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectSandboxPayload>[]
          }
          create: {
            args: Prisma.ProjectSandboxCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectSandboxPayload>
          }
          createMany: {
            args: Prisma.ProjectSandboxCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ProjectSandboxCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectSandboxPayload>[]
          }
          delete: {
            args: Prisma.ProjectSandboxDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectSandboxPayload>
          }
          update: {
            args: Prisma.ProjectSandboxUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectSandboxPayload>
          }
          deleteMany: {
            args: Prisma.ProjectSandboxDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ProjectSandboxUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.ProjectSandboxUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectSandboxPayload>
          }
          aggregate: {
            args: Prisma.ProjectSandboxAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateProjectSandbox>
          }
          groupBy: {
            args: Prisma.ProjectSandboxGroupByArgs<ExtArgs>
            result: $Utils.Optional<ProjectSandboxGroupByOutputType>[]
          }
          count: {
            args: Prisma.ProjectSandboxCountArgs<ExtArgs>
            result: $Utils.Optional<ProjectSandboxCountAggregateOutputType> | number
          }
        }
      }
      checkpoint_blobs: {
        payload: Prisma.$checkpoint_blobsPayload<ExtArgs>
        fields: Prisma.checkpoint_blobsFieldRefs
        operations: {
          findUnique: {
            args: Prisma.checkpoint_blobsFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$checkpoint_blobsPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.checkpoint_blobsFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$checkpoint_blobsPayload>
          }
          findFirst: {
            args: Prisma.checkpoint_blobsFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$checkpoint_blobsPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.checkpoint_blobsFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$checkpoint_blobsPayload>
          }
          findMany: {
            args: Prisma.checkpoint_blobsFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$checkpoint_blobsPayload>[]
          }
          create: {
            args: Prisma.checkpoint_blobsCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$checkpoint_blobsPayload>
          }
          createMany: {
            args: Prisma.checkpoint_blobsCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.checkpoint_blobsCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$checkpoint_blobsPayload>[]
          }
          delete: {
            args: Prisma.checkpoint_blobsDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$checkpoint_blobsPayload>
          }
          update: {
            args: Prisma.checkpoint_blobsUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$checkpoint_blobsPayload>
          }
          deleteMany: {
            args: Prisma.checkpoint_blobsDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.checkpoint_blobsUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.checkpoint_blobsUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$checkpoint_blobsPayload>
          }
          aggregate: {
            args: Prisma.Checkpoint_blobsAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateCheckpoint_blobs>
          }
          groupBy: {
            args: Prisma.checkpoint_blobsGroupByArgs<ExtArgs>
            result: $Utils.Optional<Checkpoint_blobsGroupByOutputType>[]
          }
          count: {
            args: Prisma.checkpoint_blobsCountArgs<ExtArgs>
            result: $Utils.Optional<Checkpoint_blobsCountAggregateOutputType> | number
          }
        }
      }
      checkpoint_migrations: {
        payload: Prisma.$checkpoint_migrationsPayload<ExtArgs>
        fields: Prisma.checkpoint_migrationsFieldRefs
        operations: {
          findUnique: {
            args: Prisma.checkpoint_migrationsFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$checkpoint_migrationsPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.checkpoint_migrationsFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$checkpoint_migrationsPayload>
          }
          findFirst: {
            args: Prisma.checkpoint_migrationsFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$checkpoint_migrationsPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.checkpoint_migrationsFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$checkpoint_migrationsPayload>
          }
          findMany: {
            args: Prisma.checkpoint_migrationsFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$checkpoint_migrationsPayload>[]
          }
          create: {
            args: Prisma.checkpoint_migrationsCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$checkpoint_migrationsPayload>
          }
          createMany: {
            args: Prisma.checkpoint_migrationsCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.checkpoint_migrationsCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$checkpoint_migrationsPayload>[]
          }
          delete: {
            args: Prisma.checkpoint_migrationsDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$checkpoint_migrationsPayload>
          }
          update: {
            args: Prisma.checkpoint_migrationsUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$checkpoint_migrationsPayload>
          }
          deleteMany: {
            args: Prisma.checkpoint_migrationsDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.checkpoint_migrationsUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.checkpoint_migrationsUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$checkpoint_migrationsPayload>
          }
          aggregate: {
            args: Prisma.Checkpoint_migrationsAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateCheckpoint_migrations>
          }
          groupBy: {
            args: Prisma.checkpoint_migrationsGroupByArgs<ExtArgs>
            result: $Utils.Optional<Checkpoint_migrationsGroupByOutputType>[]
          }
          count: {
            args: Prisma.checkpoint_migrationsCountArgs<ExtArgs>
            result: $Utils.Optional<Checkpoint_migrationsCountAggregateOutputType> | number
          }
        }
      }
      checkpoint_writes: {
        payload: Prisma.$checkpoint_writesPayload<ExtArgs>
        fields: Prisma.checkpoint_writesFieldRefs
        operations: {
          findUnique: {
            args: Prisma.checkpoint_writesFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$checkpoint_writesPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.checkpoint_writesFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$checkpoint_writesPayload>
          }
          findFirst: {
            args: Prisma.checkpoint_writesFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$checkpoint_writesPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.checkpoint_writesFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$checkpoint_writesPayload>
          }
          findMany: {
            args: Prisma.checkpoint_writesFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$checkpoint_writesPayload>[]
          }
          create: {
            args: Prisma.checkpoint_writesCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$checkpoint_writesPayload>
          }
          createMany: {
            args: Prisma.checkpoint_writesCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.checkpoint_writesCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$checkpoint_writesPayload>[]
          }
          delete: {
            args: Prisma.checkpoint_writesDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$checkpoint_writesPayload>
          }
          update: {
            args: Prisma.checkpoint_writesUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$checkpoint_writesPayload>
          }
          deleteMany: {
            args: Prisma.checkpoint_writesDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.checkpoint_writesUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.checkpoint_writesUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$checkpoint_writesPayload>
          }
          aggregate: {
            args: Prisma.Checkpoint_writesAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateCheckpoint_writes>
          }
          groupBy: {
            args: Prisma.checkpoint_writesGroupByArgs<ExtArgs>
            result: $Utils.Optional<Checkpoint_writesGroupByOutputType>[]
          }
          count: {
            args: Prisma.checkpoint_writesCountArgs<ExtArgs>
            result: $Utils.Optional<Checkpoint_writesCountAggregateOutputType> | number
          }
        }
      }
      checkpoints: {
        payload: Prisma.$checkpointsPayload<ExtArgs>
        fields: Prisma.checkpointsFieldRefs
        operations: {
          findUnique: {
            args: Prisma.checkpointsFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$checkpointsPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.checkpointsFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$checkpointsPayload>
          }
          findFirst: {
            args: Prisma.checkpointsFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$checkpointsPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.checkpointsFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$checkpointsPayload>
          }
          findMany: {
            args: Prisma.checkpointsFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$checkpointsPayload>[]
          }
          create: {
            args: Prisma.checkpointsCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$checkpointsPayload>
          }
          createMany: {
            args: Prisma.checkpointsCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.checkpointsCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$checkpointsPayload>[]
          }
          delete: {
            args: Prisma.checkpointsDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$checkpointsPayload>
          }
          update: {
            args: Prisma.checkpointsUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$checkpointsPayload>
          }
          deleteMany: {
            args: Prisma.checkpointsDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.checkpointsUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.checkpointsUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$checkpointsPayload>
          }
          aggregate: {
            args: Prisma.CheckpointsAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateCheckpoints>
          }
          groupBy: {
            args: Prisma.checkpointsGroupByArgs<ExtArgs>
            result: $Utils.Optional<CheckpointsGroupByOutputType>[]
          }
          count: {
            args: Prisma.checkpointsCountArgs<ExtArgs>
            result: $Utils.Optional<CheckpointsCountAggregateOutputType> | number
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
     * // Defaults to stdout
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events
     * log: [
     *   { emit: 'stdout', level: 'query' },
     *   { emit: 'stdout', level: 'info' },
     *   { emit: 'stdout', level: 'warn' }
     *   { emit: 'stdout', level: 'error' }
     * ]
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
  }


  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type GetLogType<T extends LogLevel | LogDefinition> = T extends LogDefinition ? T['emit'] extends 'event' ? T['level'] : never : never
  export type GetEvents<T extends any> = T extends Array<LogLevel | LogDefinition> ?
    GetLogType<T[0]> | GetLogType<T[1]> | GetLogType<T[2]> | GetLogType<T[3]>
    : never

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

  /**
   * These options are being passed into the middleware as "params"
   */
  export type MiddlewareParams = {
    model?: ModelName
    action: PrismaAction
    args: any
    dataPath: string[]
    runInTransaction: boolean
  }

  /**
   * The `T` type makes sure, that the `return proceed` is not forgotten in the middleware implementation
   */
  export type Middleware<T = any> = (
    params: MiddlewareParams,
    next: (params: MiddlewareParams) => $Utils.JsPromise<T>,
  ) => $Utils.JsPromise<T>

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
   * Count Type ProjectCountOutputType
   */

  export type ProjectCountOutputType = {
    fileVersions: number
    ProjectChatMessages: number
  }

  export type ProjectCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    fileVersions?: boolean | ProjectCountOutputTypeCountFileVersionsArgs
    ProjectChatMessages?: boolean | ProjectCountOutputTypeCountProjectChatMessagesArgs
  }

  // Custom InputTypes
  /**
   * ProjectCountOutputType without action
   */
  export type ProjectCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectCountOutputType
     */
    select?: ProjectCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * ProjectCountOutputType without action
   */
  export type ProjectCountOutputTypeCountFileVersionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: FileVersionWhereInput
  }

  /**
   * ProjectCountOutputType without action
   */
  export type ProjectCountOutputTypeCountProjectChatMessagesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ProjectChatMessagesWhereInput
  }


  /**
   * Count Type UserCountOutputType
   */

  export type UserCountOutputType = {
    projects: number
  }

  export type UserCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    projects?: boolean | UserCountOutputTypeCountProjectsArgs
  }

  // Custom InputTypes
  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserCountOutputType
     */
    select?: UserCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountProjectsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ProjectWhereInput
  }


  /**
   * Models
   */

  /**
   * Model Project
   */

  export type AggregateProject = {
    _count: ProjectCountAggregateOutputType | null
    _min: ProjectMinAggregateOutputType | null
    _max: ProjectMaxAggregateOutputType | null
  }

  export type ProjectMinAggregateOutputType = {
    id: string | null
    name: string | null
    userId: string | null
    createdAt: Date | null
    updatedAt: Date | null
    threadId: string | null
    latestCheckpointId: string | null
  }

  export type ProjectMaxAggregateOutputType = {
    id: string | null
    name: string | null
    userId: string | null
    createdAt: Date | null
    updatedAt: Date | null
    threadId: string | null
    latestCheckpointId: string | null
  }

  export type ProjectCountAggregateOutputType = {
    id: number
    name: number
    userId: number
    createdAt: number
    updatedAt: number
    threadId: number
    latestCheckpointId: number
    _all: number
  }


  export type ProjectMinAggregateInputType = {
    id?: true
    name?: true
    userId?: true
    createdAt?: true
    updatedAt?: true
    threadId?: true
    latestCheckpointId?: true
  }

  export type ProjectMaxAggregateInputType = {
    id?: true
    name?: true
    userId?: true
    createdAt?: true
    updatedAt?: true
    threadId?: true
    latestCheckpointId?: true
  }

  export type ProjectCountAggregateInputType = {
    id?: true
    name?: true
    userId?: true
    createdAt?: true
    updatedAt?: true
    threadId?: true
    latestCheckpointId?: true
    _all?: true
  }

  export type ProjectAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Project to aggregate.
     */
    where?: ProjectWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Projects to fetch.
     */
    orderBy?: ProjectOrderByWithRelationInput | ProjectOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ProjectWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Projects from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Projects.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Projects
    **/
    _count?: true | ProjectCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ProjectMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ProjectMaxAggregateInputType
  }

  export type GetProjectAggregateType<T extends ProjectAggregateArgs> = {
        [P in keyof T & keyof AggregateProject]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateProject[P]>
      : GetScalarType<T[P], AggregateProject[P]>
  }




  export type ProjectGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ProjectWhereInput
    orderBy?: ProjectOrderByWithAggregationInput | ProjectOrderByWithAggregationInput[]
    by: ProjectScalarFieldEnum[] | ProjectScalarFieldEnum
    having?: ProjectScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ProjectCountAggregateInputType | true
    _min?: ProjectMinAggregateInputType
    _max?: ProjectMaxAggregateInputType
  }

  export type ProjectGroupByOutputType = {
    id: string
    name: string
    userId: string
    createdAt: Date
    updatedAt: Date
    threadId: string | null
    latestCheckpointId: string | null
    _count: ProjectCountAggregateOutputType | null
    _min: ProjectMinAggregateOutputType | null
    _max: ProjectMaxAggregateOutputType | null
  }

  type GetProjectGroupByPayload<T extends ProjectGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ProjectGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ProjectGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ProjectGroupByOutputType[P]>
            : GetScalarType<T[P], ProjectGroupByOutputType[P]>
        }
      >
    >


  export type ProjectSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    userId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    threadId?: boolean
    latestCheckpointId?: boolean
    fileVersions?: boolean | Project$fileVersionsArgs<ExtArgs>
    user?: boolean | UserDefaultArgs<ExtArgs>
    ProjectChatMessages?: boolean | Project$ProjectChatMessagesArgs<ExtArgs>
    ProjectDB?: boolean | Project$ProjectDBArgs<ExtArgs>
    ProjectS3Service?: boolean | Project$ProjectS3ServiceArgs<ExtArgs>
    ProjectSandbox?: boolean | Project$ProjectSandboxArgs<ExtArgs>
    _count?: boolean | ProjectCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["project"]>

  export type ProjectSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    userId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    threadId?: boolean
    latestCheckpointId?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["project"]>

  export type ProjectSelectScalar = {
    id?: boolean
    name?: boolean
    userId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    threadId?: boolean
    latestCheckpointId?: boolean
  }

  export type ProjectInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    fileVersions?: boolean | Project$fileVersionsArgs<ExtArgs>
    user?: boolean | UserDefaultArgs<ExtArgs>
    ProjectChatMessages?: boolean | Project$ProjectChatMessagesArgs<ExtArgs>
    ProjectDB?: boolean | Project$ProjectDBArgs<ExtArgs>
    ProjectS3Service?: boolean | Project$ProjectS3ServiceArgs<ExtArgs>
    ProjectSandbox?: boolean | Project$ProjectSandboxArgs<ExtArgs>
    _count?: boolean | ProjectCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type ProjectIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }

  export type $ProjectPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Project"
    objects: {
      fileVersions: Prisma.$FileVersionPayload<ExtArgs>[]
      user: Prisma.$UserPayload<ExtArgs>
      ProjectChatMessages: Prisma.$ProjectChatMessagesPayload<ExtArgs>[]
      ProjectDB: Prisma.$ProjectDBPayload<ExtArgs> | null
      ProjectS3Service: Prisma.$ProjectS3ServicePayload<ExtArgs> | null
      ProjectSandbox: Prisma.$ProjectSandboxPayload<ExtArgs> | null
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      name: string
      userId: string
      createdAt: Date
      updatedAt: Date
      threadId: string | null
      latestCheckpointId: string | null
    }, ExtArgs["result"]["project"]>
    composites: {}
  }

  type ProjectGetPayload<S extends boolean | null | undefined | ProjectDefaultArgs> = $Result.GetResult<Prisma.$ProjectPayload, S>

  type ProjectCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<ProjectFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: ProjectCountAggregateInputType | true
    }

  export interface ProjectDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Project'], meta: { name: 'Project' } }
    /**
     * Find zero or one Project that matches the filter.
     * @param {ProjectFindUniqueArgs} args - Arguments to find a Project
     * @example
     * // Get one Project
     * const project = await prisma.project.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ProjectFindUniqueArgs>(args: SelectSubset<T, ProjectFindUniqueArgs<ExtArgs>>): Prisma__ProjectClient<$Result.GetResult<Prisma.$ProjectPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one Project that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {ProjectFindUniqueOrThrowArgs} args - Arguments to find a Project
     * @example
     * // Get one Project
     * const project = await prisma.project.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ProjectFindUniqueOrThrowArgs>(args: SelectSubset<T, ProjectFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ProjectClient<$Result.GetResult<Prisma.$ProjectPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first Project that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectFindFirstArgs} args - Arguments to find a Project
     * @example
     * // Get one Project
     * const project = await prisma.project.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ProjectFindFirstArgs>(args?: SelectSubset<T, ProjectFindFirstArgs<ExtArgs>>): Prisma__ProjectClient<$Result.GetResult<Prisma.$ProjectPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first Project that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectFindFirstOrThrowArgs} args - Arguments to find a Project
     * @example
     * // Get one Project
     * const project = await prisma.project.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ProjectFindFirstOrThrowArgs>(args?: SelectSubset<T, ProjectFindFirstOrThrowArgs<ExtArgs>>): Prisma__ProjectClient<$Result.GetResult<Prisma.$ProjectPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more Projects that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Projects
     * const projects = await prisma.project.findMany()
     * 
     * // Get first 10 Projects
     * const projects = await prisma.project.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const projectWithIdOnly = await prisma.project.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ProjectFindManyArgs>(args?: SelectSubset<T, ProjectFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProjectPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a Project.
     * @param {ProjectCreateArgs} args - Arguments to create a Project.
     * @example
     * // Create one Project
     * const Project = await prisma.project.create({
     *   data: {
     *     // ... data to create a Project
     *   }
     * })
     * 
     */
    create<T extends ProjectCreateArgs>(args: SelectSubset<T, ProjectCreateArgs<ExtArgs>>): Prisma__ProjectClient<$Result.GetResult<Prisma.$ProjectPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many Projects.
     * @param {ProjectCreateManyArgs} args - Arguments to create many Projects.
     * @example
     * // Create many Projects
     * const project = await prisma.project.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ProjectCreateManyArgs>(args?: SelectSubset<T, ProjectCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Projects and returns the data saved in the database.
     * @param {ProjectCreateManyAndReturnArgs} args - Arguments to create many Projects.
     * @example
     * // Create many Projects
     * const project = await prisma.project.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Projects and only return the `id`
     * const projectWithIdOnly = await prisma.project.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ProjectCreateManyAndReturnArgs>(args?: SelectSubset<T, ProjectCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProjectPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a Project.
     * @param {ProjectDeleteArgs} args - Arguments to delete one Project.
     * @example
     * // Delete one Project
     * const Project = await prisma.project.delete({
     *   where: {
     *     // ... filter to delete one Project
     *   }
     * })
     * 
     */
    delete<T extends ProjectDeleteArgs>(args: SelectSubset<T, ProjectDeleteArgs<ExtArgs>>): Prisma__ProjectClient<$Result.GetResult<Prisma.$ProjectPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one Project.
     * @param {ProjectUpdateArgs} args - Arguments to update one Project.
     * @example
     * // Update one Project
     * const project = await prisma.project.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ProjectUpdateArgs>(args: SelectSubset<T, ProjectUpdateArgs<ExtArgs>>): Prisma__ProjectClient<$Result.GetResult<Prisma.$ProjectPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more Projects.
     * @param {ProjectDeleteManyArgs} args - Arguments to filter Projects to delete.
     * @example
     * // Delete a few Projects
     * const { count } = await prisma.project.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ProjectDeleteManyArgs>(args?: SelectSubset<T, ProjectDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Projects.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Projects
     * const project = await prisma.project.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ProjectUpdateManyArgs>(args: SelectSubset<T, ProjectUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Project.
     * @param {ProjectUpsertArgs} args - Arguments to update or create a Project.
     * @example
     * // Update or create a Project
     * const project = await prisma.project.upsert({
     *   create: {
     *     // ... data to create a Project
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Project we want to update
     *   }
     * })
     */
    upsert<T extends ProjectUpsertArgs>(args: SelectSubset<T, ProjectUpsertArgs<ExtArgs>>): Prisma__ProjectClient<$Result.GetResult<Prisma.$ProjectPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of Projects.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectCountArgs} args - Arguments to filter Projects to count.
     * @example
     * // Count the number of Projects
     * const count = await prisma.project.count({
     *   where: {
     *     // ... the filter for the Projects we want to count
     *   }
     * })
    **/
    count<T extends ProjectCountArgs>(
      args?: Subset<T, ProjectCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ProjectCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Project.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends ProjectAggregateArgs>(args: Subset<T, ProjectAggregateArgs>): Prisma.PrismaPromise<GetProjectAggregateType<T>>

    /**
     * Group by Project.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectGroupByArgs} args - Group by arguments.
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
      T extends ProjectGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ProjectGroupByArgs['orderBy'] }
        : { orderBy?: ProjectGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, ProjectGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetProjectGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Project model
   */
  readonly fields: ProjectFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Project.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ProjectClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    fileVersions<T extends Project$fileVersionsArgs<ExtArgs> = {}>(args?: Subset<T, Project$fileVersionsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FileVersionPayload<ExtArgs>, T, "findMany"> | Null>
    user<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    ProjectChatMessages<T extends Project$ProjectChatMessagesArgs<ExtArgs> = {}>(args?: Subset<T, Project$ProjectChatMessagesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProjectChatMessagesPayload<ExtArgs>, T, "findMany"> | Null>
    ProjectDB<T extends Project$ProjectDBArgs<ExtArgs> = {}>(args?: Subset<T, Project$ProjectDBArgs<ExtArgs>>): Prisma__ProjectDBClient<$Result.GetResult<Prisma.$ProjectDBPayload<ExtArgs>, T, "findUniqueOrThrow"> | null, null, ExtArgs>
    ProjectS3Service<T extends Project$ProjectS3ServiceArgs<ExtArgs> = {}>(args?: Subset<T, Project$ProjectS3ServiceArgs<ExtArgs>>): Prisma__ProjectS3ServiceClient<$Result.GetResult<Prisma.$ProjectS3ServicePayload<ExtArgs>, T, "findUniqueOrThrow"> | null, null, ExtArgs>
    ProjectSandbox<T extends Project$ProjectSandboxArgs<ExtArgs> = {}>(args?: Subset<T, Project$ProjectSandboxArgs<ExtArgs>>): Prisma__ProjectSandboxClient<$Result.GetResult<Prisma.$ProjectSandboxPayload<ExtArgs>, T, "findUniqueOrThrow"> | null, null, ExtArgs>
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
   * Fields of the Project model
   */ 
  interface ProjectFieldRefs {
    readonly id: FieldRef<"Project", 'String'>
    readonly name: FieldRef<"Project", 'String'>
    readonly userId: FieldRef<"Project", 'String'>
    readonly createdAt: FieldRef<"Project", 'DateTime'>
    readonly updatedAt: FieldRef<"Project", 'DateTime'>
    readonly threadId: FieldRef<"Project", 'String'>
    readonly latestCheckpointId: FieldRef<"Project", 'String'>
  }
    

  // Custom InputTypes
  /**
   * Project findUnique
   */
  export type ProjectFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Project
     */
    select?: ProjectSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectInclude<ExtArgs> | null
    /**
     * Filter, which Project to fetch.
     */
    where: ProjectWhereUniqueInput
  }

  /**
   * Project findUniqueOrThrow
   */
  export type ProjectFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Project
     */
    select?: ProjectSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectInclude<ExtArgs> | null
    /**
     * Filter, which Project to fetch.
     */
    where: ProjectWhereUniqueInput
  }

  /**
   * Project findFirst
   */
  export type ProjectFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Project
     */
    select?: ProjectSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectInclude<ExtArgs> | null
    /**
     * Filter, which Project to fetch.
     */
    where?: ProjectWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Projects to fetch.
     */
    orderBy?: ProjectOrderByWithRelationInput | ProjectOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Projects.
     */
    cursor?: ProjectWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Projects from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Projects.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Projects.
     */
    distinct?: ProjectScalarFieldEnum | ProjectScalarFieldEnum[]
  }

  /**
   * Project findFirstOrThrow
   */
  export type ProjectFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Project
     */
    select?: ProjectSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectInclude<ExtArgs> | null
    /**
     * Filter, which Project to fetch.
     */
    where?: ProjectWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Projects to fetch.
     */
    orderBy?: ProjectOrderByWithRelationInput | ProjectOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Projects.
     */
    cursor?: ProjectWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Projects from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Projects.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Projects.
     */
    distinct?: ProjectScalarFieldEnum | ProjectScalarFieldEnum[]
  }

  /**
   * Project findMany
   */
  export type ProjectFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Project
     */
    select?: ProjectSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectInclude<ExtArgs> | null
    /**
     * Filter, which Projects to fetch.
     */
    where?: ProjectWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Projects to fetch.
     */
    orderBy?: ProjectOrderByWithRelationInput | ProjectOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Projects.
     */
    cursor?: ProjectWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Projects from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Projects.
     */
    skip?: number
    distinct?: ProjectScalarFieldEnum | ProjectScalarFieldEnum[]
  }

  /**
   * Project create
   */
  export type ProjectCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Project
     */
    select?: ProjectSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectInclude<ExtArgs> | null
    /**
     * The data needed to create a Project.
     */
    data: XOR<ProjectCreateInput, ProjectUncheckedCreateInput>
  }

  /**
   * Project createMany
   */
  export type ProjectCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Projects.
     */
    data: ProjectCreateManyInput | ProjectCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Project createManyAndReturn
   */
  export type ProjectCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Project
     */
    select?: ProjectSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many Projects.
     */
    data: ProjectCreateManyInput | ProjectCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Project update
   */
  export type ProjectUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Project
     */
    select?: ProjectSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectInclude<ExtArgs> | null
    /**
     * The data needed to update a Project.
     */
    data: XOR<ProjectUpdateInput, ProjectUncheckedUpdateInput>
    /**
     * Choose, which Project to update.
     */
    where: ProjectWhereUniqueInput
  }

  /**
   * Project updateMany
   */
  export type ProjectUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Projects.
     */
    data: XOR<ProjectUpdateManyMutationInput, ProjectUncheckedUpdateManyInput>
    /**
     * Filter which Projects to update
     */
    where?: ProjectWhereInput
  }

  /**
   * Project upsert
   */
  export type ProjectUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Project
     */
    select?: ProjectSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectInclude<ExtArgs> | null
    /**
     * The filter to search for the Project to update in case it exists.
     */
    where: ProjectWhereUniqueInput
    /**
     * In case the Project found by the `where` argument doesn't exist, create a new Project with this data.
     */
    create: XOR<ProjectCreateInput, ProjectUncheckedCreateInput>
    /**
     * In case the Project was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ProjectUpdateInput, ProjectUncheckedUpdateInput>
  }

  /**
   * Project delete
   */
  export type ProjectDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Project
     */
    select?: ProjectSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectInclude<ExtArgs> | null
    /**
     * Filter which Project to delete.
     */
    where: ProjectWhereUniqueInput
  }

  /**
   * Project deleteMany
   */
  export type ProjectDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Projects to delete
     */
    where?: ProjectWhereInput
  }

  /**
   * Project.fileVersions
   */
  export type Project$fileVersionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FileVersion
     */
    select?: FileVersionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FileVersionInclude<ExtArgs> | null
    where?: FileVersionWhereInput
    orderBy?: FileVersionOrderByWithRelationInput | FileVersionOrderByWithRelationInput[]
    cursor?: FileVersionWhereUniqueInput
    take?: number
    skip?: number
    distinct?: FileVersionScalarFieldEnum | FileVersionScalarFieldEnum[]
  }

  /**
   * Project.ProjectChatMessages
   */
  export type Project$ProjectChatMessagesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectChatMessages
     */
    select?: ProjectChatMessagesSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectChatMessagesInclude<ExtArgs> | null
    where?: ProjectChatMessagesWhereInput
    orderBy?: ProjectChatMessagesOrderByWithRelationInput | ProjectChatMessagesOrderByWithRelationInput[]
    cursor?: ProjectChatMessagesWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ProjectChatMessagesScalarFieldEnum | ProjectChatMessagesScalarFieldEnum[]
  }

  /**
   * Project.ProjectDB
   */
  export type Project$ProjectDBArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectDB
     */
    select?: ProjectDBSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectDBInclude<ExtArgs> | null
    where?: ProjectDBWhereInput
  }

  /**
   * Project.ProjectS3Service
   */
  export type Project$ProjectS3ServiceArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectS3Service
     */
    select?: ProjectS3ServiceSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectS3ServiceInclude<ExtArgs> | null
    where?: ProjectS3ServiceWhereInput
  }

  /**
   * Project.ProjectSandbox
   */
  export type Project$ProjectSandboxArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectSandbox
     */
    select?: ProjectSandboxSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectSandboxInclude<ExtArgs> | null
    where?: ProjectSandboxWhereInput
  }

  /**
   * Project without action
   */
  export type ProjectDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Project
     */
    select?: ProjectSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectInclude<ExtArgs> | null
  }


  /**
   * Model User
   */

  export type AggregateUser = {
    _count: UserCountAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  export type UserMinAggregateOutputType = {
    id: string | null
    clerkId: string | null
  }

  export type UserMaxAggregateOutputType = {
    id: string | null
    clerkId: string | null
  }

  export type UserCountAggregateOutputType = {
    id: number
    clerkId: number
    _all: number
  }


  export type UserMinAggregateInputType = {
    id?: true
    clerkId?: true
  }

  export type UserMaxAggregateInputType = {
    id?: true
    clerkId?: true
  }

  export type UserCountAggregateInputType = {
    id?: true
    clerkId?: true
    _all?: true
  }

  export type UserAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which User to aggregate.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: UserWhereUniqueInput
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
    _count?: true | UserCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: UserMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: UserMaxAggregateInputType
  }

  export type GetUserAggregateType<T extends UserAggregateArgs> = {
        [P in keyof T & keyof AggregateUser]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateUser[P]>
      : GetScalarType<T[P], AggregateUser[P]>
  }




  export type UserGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UserWhereInput
    orderBy?: UserOrderByWithAggregationInput | UserOrderByWithAggregationInput[]
    by: UserScalarFieldEnum[] | UserScalarFieldEnum
    having?: UserScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: UserCountAggregateInputType | true
    _min?: UserMinAggregateInputType
    _max?: UserMaxAggregateInputType
  }

  export type UserGroupByOutputType = {
    id: string
    clerkId: string
    _count: UserCountAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  type GetUserGroupByPayload<T extends UserGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<UserGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof UserGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], UserGroupByOutputType[P]>
            : GetScalarType<T[P], UserGroupByOutputType[P]>
        }
      >
    >


  export type UserSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    clerkId?: boolean
    projects?: boolean | User$projectsArgs<ExtArgs>
    _count?: boolean | UserCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["user"]>

  export type UserSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    clerkId?: boolean
  }, ExtArgs["result"]["user"]>

  export type UserSelectScalar = {
    id?: boolean
    clerkId?: boolean
  }

  export type UserInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    projects?: boolean | User$projectsArgs<ExtArgs>
    _count?: boolean | UserCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type UserIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $UserPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "User"
    objects: {
      projects: Prisma.$ProjectPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      clerkId: string
    }, ExtArgs["result"]["user"]>
    composites: {}
  }

  type UserGetPayload<S extends boolean | null | undefined | UserDefaultArgs> = $Result.GetResult<Prisma.$UserPayload, S>

  type UserCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<UserFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: UserCountAggregateInputType | true
    }

  export interface UserDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['User'], meta: { name: 'User' } }
    /**
     * Find zero or one User that matches the filter.
     * @param {UserFindUniqueArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends UserFindUniqueArgs>(args: SelectSubset<T, UserFindUniqueArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one User that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {UserFindUniqueOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends UserFindUniqueOrThrowArgs>(args: SelectSubset<T, UserFindUniqueOrThrowArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first User that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends UserFindFirstArgs>(args?: SelectSubset<T, UserFindFirstArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first User that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends UserFindFirstOrThrowArgs>(args?: SelectSubset<T, UserFindFirstOrThrowArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more Users that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Users
     * const users = await prisma.user.findMany()
     * 
     * // Get first 10 Users
     * const users = await prisma.user.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const userWithIdOnly = await prisma.user.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends UserFindManyArgs>(args?: SelectSubset<T, UserFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a User.
     * @param {UserCreateArgs} args - Arguments to create a User.
     * @example
     * // Create one User
     * const User = await prisma.user.create({
     *   data: {
     *     // ... data to create a User
     *   }
     * })
     * 
     */
    create<T extends UserCreateArgs>(args: SelectSubset<T, UserCreateArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many Users.
     * @param {UserCreateManyArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends UserCreateManyArgs>(args?: SelectSubset<T, UserCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Users and returns the data saved in the database.
     * @param {UserCreateManyAndReturnArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Users and only return the `id`
     * const userWithIdOnly = await prisma.user.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends UserCreateManyAndReturnArgs>(args?: SelectSubset<T, UserCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a User.
     * @param {UserDeleteArgs} args - Arguments to delete one User.
     * @example
     * // Delete one User
     * const User = await prisma.user.delete({
     *   where: {
     *     // ... filter to delete one User
     *   }
     * })
     * 
     */
    delete<T extends UserDeleteArgs>(args: SelectSubset<T, UserDeleteArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one User.
     * @param {UserUpdateArgs} args - Arguments to update one User.
     * @example
     * // Update one User
     * const user = await prisma.user.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends UserUpdateArgs>(args: SelectSubset<T, UserUpdateArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more Users.
     * @param {UserDeleteManyArgs} args - Arguments to filter Users to delete.
     * @example
     * // Delete a few Users
     * const { count } = await prisma.user.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends UserDeleteManyArgs>(args?: SelectSubset<T, UserDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Users
     * const user = await prisma.user.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends UserUpdateManyArgs>(args: SelectSubset<T, UserUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one User.
     * @param {UserUpsertArgs} args - Arguments to update or create a User.
     * @example
     * // Update or create a User
     * const user = await prisma.user.upsert({
     *   create: {
     *     // ... data to create a User
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the User we want to update
     *   }
     * })
     */
    upsert<T extends UserUpsertArgs>(args: SelectSubset<T, UserUpsertArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserCountArgs} args - Arguments to filter Users to count.
     * @example
     * // Count the number of Users
     * const count = await prisma.user.count({
     *   where: {
     *     // ... the filter for the Users we want to count
     *   }
     * })
    **/
    count<T extends UserCountArgs>(
      args?: Subset<T, UserCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], UserCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends UserAggregateArgs>(args: Subset<T, UserAggregateArgs>): Prisma.PrismaPromise<GetUserAggregateType<T>>

    /**
     * Group by User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserGroupByArgs} args - Group by arguments.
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
      T extends UserGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: UserGroupByArgs['orderBy'] }
        : { orderBy?: UserGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, UserGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUserGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the User model
   */
  readonly fields: UserFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for User.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__UserClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    projects<T extends User$projectsArgs<ExtArgs> = {}>(args?: Subset<T, User$projectsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProjectPayload<ExtArgs>, T, "findMany"> | Null>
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
   * Fields of the User model
   */ 
  interface UserFieldRefs {
    readonly id: FieldRef<"User", 'String'>
    readonly clerkId: FieldRef<"User", 'String'>
  }
    

  // Custom InputTypes
  /**
   * User findUnique
   */
  export type UserFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User findUniqueOrThrow
   */
  export type UserFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User findFirst
   */
  export type UserFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Users.
     */
    cursor?: UserWhereUniqueInput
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
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User findFirstOrThrow
   */
  export type UserFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Users.
     */
    cursor?: UserWhereUniqueInput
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
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User findMany
   */
  export type UserFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which Users to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Users.
     */
    cursor?: UserWhereUniqueInput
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
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User create
   */
  export type UserCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The data needed to create a User.
     */
    data: XOR<UserCreateInput, UserUncheckedCreateInput>
  }

  /**
   * User createMany
   */
  export type UserCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Users.
     */
    data: UserCreateManyInput | UserCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * User createManyAndReturn
   */
  export type UserCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many Users.
     */
    data: UserCreateManyInput | UserCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * User update
   */
  export type UserUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The data needed to update a User.
     */
    data: XOR<UserUpdateInput, UserUncheckedUpdateInput>
    /**
     * Choose, which User to update.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User updateMany
   */
  export type UserUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Users.
     */
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyInput>
    /**
     * Filter which Users to update
     */
    where?: UserWhereInput
  }

  /**
   * User upsert
   */
  export type UserUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The filter to search for the User to update in case it exists.
     */
    where: UserWhereUniqueInput
    /**
     * In case the User found by the `where` argument doesn't exist, create a new User with this data.
     */
    create: XOR<UserCreateInput, UserUncheckedCreateInput>
    /**
     * In case the User was found with the provided `where` argument, update it with this data.
     */
    update: XOR<UserUpdateInput, UserUncheckedUpdateInput>
  }

  /**
   * User delete
   */
  export type UserDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter which User to delete.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User deleteMany
   */
  export type UserDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Users to delete
     */
    where?: UserWhereInput
  }

  /**
   * User.projects
   */
  export type User$projectsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Project
     */
    select?: ProjectSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectInclude<ExtArgs> | null
    where?: ProjectWhereInput
    orderBy?: ProjectOrderByWithRelationInput | ProjectOrderByWithRelationInput[]
    cursor?: ProjectWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ProjectScalarFieldEnum | ProjectScalarFieldEnum[]
  }

  /**
   * User without action
   */
  export type UserDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
  }


  /**
   * Model FileVersion
   */

  export type AggregateFileVersion = {
    _count: FileVersionCountAggregateOutputType | null
    _avg: FileVersionAvgAggregateOutputType | null
    _sum: FileVersionSumAggregateOutputType | null
    _min: FileVersionMinAggregateOutputType | null
    _max: FileVersionMaxAggregateOutputType | null
  }

  export type FileVersionAvgAggregateOutputType = {
    versionNumber: number | null
  }

  export type FileVersionSumAggregateOutputType = {
    versionNumber: number | null
  }

  export type FileVersionMinAggregateOutputType = {
    id: string | null
    projectId: string | null
    versionNumber: number | null
    s3Path: string | null
    createdAt: Date | null
  }

  export type FileVersionMaxAggregateOutputType = {
    id: string | null
    projectId: string | null
    versionNumber: number | null
    s3Path: string | null
    createdAt: Date | null
  }

  export type FileVersionCountAggregateOutputType = {
    id: number
    projectId: number
    versionNumber: number
    s3Path: number
    filesManifest: number
    createdAt: number
    _all: number
  }


  export type FileVersionAvgAggregateInputType = {
    versionNumber?: true
  }

  export type FileVersionSumAggregateInputType = {
    versionNumber?: true
  }

  export type FileVersionMinAggregateInputType = {
    id?: true
    projectId?: true
    versionNumber?: true
    s3Path?: true
    createdAt?: true
  }

  export type FileVersionMaxAggregateInputType = {
    id?: true
    projectId?: true
    versionNumber?: true
    s3Path?: true
    createdAt?: true
  }

  export type FileVersionCountAggregateInputType = {
    id?: true
    projectId?: true
    versionNumber?: true
    s3Path?: true
    filesManifest?: true
    createdAt?: true
    _all?: true
  }

  export type FileVersionAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which FileVersion to aggregate.
     */
    where?: FileVersionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FileVersions to fetch.
     */
    orderBy?: FileVersionOrderByWithRelationInput | FileVersionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: FileVersionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FileVersions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FileVersions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned FileVersions
    **/
    _count?: true | FileVersionCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: FileVersionAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: FileVersionSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: FileVersionMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: FileVersionMaxAggregateInputType
  }

  export type GetFileVersionAggregateType<T extends FileVersionAggregateArgs> = {
        [P in keyof T & keyof AggregateFileVersion]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateFileVersion[P]>
      : GetScalarType<T[P], AggregateFileVersion[P]>
  }




  export type FileVersionGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: FileVersionWhereInput
    orderBy?: FileVersionOrderByWithAggregationInput | FileVersionOrderByWithAggregationInput[]
    by: FileVersionScalarFieldEnum[] | FileVersionScalarFieldEnum
    having?: FileVersionScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: FileVersionCountAggregateInputType | true
    _avg?: FileVersionAvgAggregateInputType
    _sum?: FileVersionSumAggregateInputType
    _min?: FileVersionMinAggregateInputType
    _max?: FileVersionMaxAggregateInputType
  }

  export type FileVersionGroupByOutputType = {
    id: string
    projectId: string
    versionNumber: number
    s3Path: string
    filesManifest: JsonValue | null
    createdAt: Date
    _count: FileVersionCountAggregateOutputType | null
    _avg: FileVersionAvgAggregateOutputType | null
    _sum: FileVersionSumAggregateOutputType | null
    _min: FileVersionMinAggregateOutputType | null
    _max: FileVersionMaxAggregateOutputType | null
  }

  type GetFileVersionGroupByPayload<T extends FileVersionGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<FileVersionGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof FileVersionGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], FileVersionGroupByOutputType[P]>
            : GetScalarType<T[P], FileVersionGroupByOutputType[P]>
        }
      >
    >


  export type FileVersionSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    projectId?: boolean
    versionNumber?: boolean
    s3Path?: boolean
    filesManifest?: boolean
    createdAt?: boolean
    project?: boolean | ProjectDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["fileVersion"]>

  export type FileVersionSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    projectId?: boolean
    versionNumber?: boolean
    s3Path?: boolean
    filesManifest?: boolean
    createdAt?: boolean
    project?: boolean | ProjectDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["fileVersion"]>

  export type FileVersionSelectScalar = {
    id?: boolean
    projectId?: boolean
    versionNumber?: boolean
    s3Path?: boolean
    filesManifest?: boolean
    createdAt?: boolean
  }

  export type FileVersionInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    project?: boolean | ProjectDefaultArgs<ExtArgs>
  }
  export type FileVersionIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    project?: boolean | ProjectDefaultArgs<ExtArgs>
  }

  export type $FileVersionPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "FileVersion"
    objects: {
      project: Prisma.$ProjectPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      projectId: string
      versionNumber: number
      s3Path: string
      filesManifest: Prisma.JsonValue | null
      createdAt: Date
    }, ExtArgs["result"]["fileVersion"]>
    composites: {}
  }

  type FileVersionGetPayload<S extends boolean | null | undefined | FileVersionDefaultArgs> = $Result.GetResult<Prisma.$FileVersionPayload, S>

  type FileVersionCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<FileVersionFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: FileVersionCountAggregateInputType | true
    }

  export interface FileVersionDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['FileVersion'], meta: { name: 'FileVersion' } }
    /**
     * Find zero or one FileVersion that matches the filter.
     * @param {FileVersionFindUniqueArgs} args - Arguments to find a FileVersion
     * @example
     * // Get one FileVersion
     * const fileVersion = await prisma.fileVersion.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends FileVersionFindUniqueArgs>(args: SelectSubset<T, FileVersionFindUniqueArgs<ExtArgs>>): Prisma__FileVersionClient<$Result.GetResult<Prisma.$FileVersionPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one FileVersion that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {FileVersionFindUniqueOrThrowArgs} args - Arguments to find a FileVersion
     * @example
     * // Get one FileVersion
     * const fileVersion = await prisma.fileVersion.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends FileVersionFindUniqueOrThrowArgs>(args: SelectSubset<T, FileVersionFindUniqueOrThrowArgs<ExtArgs>>): Prisma__FileVersionClient<$Result.GetResult<Prisma.$FileVersionPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first FileVersion that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FileVersionFindFirstArgs} args - Arguments to find a FileVersion
     * @example
     * // Get one FileVersion
     * const fileVersion = await prisma.fileVersion.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends FileVersionFindFirstArgs>(args?: SelectSubset<T, FileVersionFindFirstArgs<ExtArgs>>): Prisma__FileVersionClient<$Result.GetResult<Prisma.$FileVersionPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first FileVersion that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FileVersionFindFirstOrThrowArgs} args - Arguments to find a FileVersion
     * @example
     * // Get one FileVersion
     * const fileVersion = await prisma.fileVersion.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends FileVersionFindFirstOrThrowArgs>(args?: SelectSubset<T, FileVersionFindFirstOrThrowArgs<ExtArgs>>): Prisma__FileVersionClient<$Result.GetResult<Prisma.$FileVersionPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more FileVersions that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FileVersionFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all FileVersions
     * const fileVersions = await prisma.fileVersion.findMany()
     * 
     * // Get first 10 FileVersions
     * const fileVersions = await prisma.fileVersion.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const fileVersionWithIdOnly = await prisma.fileVersion.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends FileVersionFindManyArgs>(args?: SelectSubset<T, FileVersionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FileVersionPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a FileVersion.
     * @param {FileVersionCreateArgs} args - Arguments to create a FileVersion.
     * @example
     * // Create one FileVersion
     * const FileVersion = await prisma.fileVersion.create({
     *   data: {
     *     // ... data to create a FileVersion
     *   }
     * })
     * 
     */
    create<T extends FileVersionCreateArgs>(args: SelectSubset<T, FileVersionCreateArgs<ExtArgs>>): Prisma__FileVersionClient<$Result.GetResult<Prisma.$FileVersionPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many FileVersions.
     * @param {FileVersionCreateManyArgs} args - Arguments to create many FileVersions.
     * @example
     * // Create many FileVersions
     * const fileVersion = await prisma.fileVersion.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends FileVersionCreateManyArgs>(args?: SelectSubset<T, FileVersionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many FileVersions and returns the data saved in the database.
     * @param {FileVersionCreateManyAndReturnArgs} args - Arguments to create many FileVersions.
     * @example
     * // Create many FileVersions
     * const fileVersion = await prisma.fileVersion.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many FileVersions and only return the `id`
     * const fileVersionWithIdOnly = await prisma.fileVersion.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends FileVersionCreateManyAndReturnArgs>(args?: SelectSubset<T, FileVersionCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FileVersionPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a FileVersion.
     * @param {FileVersionDeleteArgs} args - Arguments to delete one FileVersion.
     * @example
     * // Delete one FileVersion
     * const FileVersion = await prisma.fileVersion.delete({
     *   where: {
     *     // ... filter to delete one FileVersion
     *   }
     * })
     * 
     */
    delete<T extends FileVersionDeleteArgs>(args: SelectSubset<T, FileVersionDeleteArgs<ExtArgs>>): Prisma__FileVersionClient<$Result.GetResult<Prisma.$FileVersionPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one FileVersion.
     * @param {FileVersionUpdateArgs} args - Arguments to update one FileVersion.
     * @example
     * // Update one FileVersion
     * const fileVersion = await prisma.fileVersion.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends FileVersionUpdateArgs>(args: SelectSubset<T, FileVersionUpdateArgs<ExtArgs>>): Prisma__FileVersionClient<$Result.GetResult<Prisma.$FileVersionPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more FileVersions.
     * @param {FileVersionDeleteManyArgs} args - Arguments to filter FileVersions to delete.
     * @example
     * // Delete a few FileVersions
     * const { count } = await prisma.fileVersion.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends FileVersionDeleteManyArgs>(args?: SelectSubset<T, FileVersionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more FileVersions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FileVersionUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many FileVersions
     * const fileVersion = await prisma.fileVersion.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends FileVersionUpdateManyArgs>(args: SelectSubset<T, FileVersionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one FileVersion.
     * @param {FileVersionUpsertArgs} args - Arguments to update or create a FileVersion.
     * @example
     * // Update or create a FileVersion
     * const fileVersion = await prisma.fileVersion.upsert({
     *   create: {
     *     // ... data to create a FileVersion
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the FileVersion we want to update
     *   }
     * })
     */
    upsert<T extends FileVersionUpsertArgs>(args: SelectSubset<T, FileVersionUpsertArgs<ExtArgs>>): Prisma__FileVersionClient<$Result.GetResult<Prisma.$FileVersionPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of FileVersions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FileVersionCountArgs} args - Arguments to filter FileVersions to count.
     * @example
     * // Count the number of FileVersions
     * const count = await prisma.fileVersion.count({
     *   where: {
     *     // ... the filter for the FileVersions we want to count
     *   }
     * })
    **/
    count<T extends FileVersionCountArgs>(
      args?: Subset<T, FileVersionCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], FileVersionCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a FileVersion.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FileVersionAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends FileVersionAggregateArgs>(args: Subset<T, FileVersionAggregateArgs>): Prisma.PrismaPromise<GetFileVersionAggregateType<T>>

    /**
     * Group by FileVersion.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FileVersionGroupByArgs} args - Group by arguments.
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
      T extends FileVersionGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: FileVersionGroupByArgs['orderBy'] }
        : { orderBy?: FileVersionGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, FileVersionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetFileVersionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the FileVersion model
   */
  readonly fields: FileVersionFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for FileVersion.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__FileVersionClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    project<T extends ProjectDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ProjectDefaultArgs<ExtArgs>>): Prisma__ProjectClient<$Result.GetResult<Prisma.$ProjectPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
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
   * Fields of the FileVersion model
   */ 
  interface FileVersionFieldRefs {
    readonly id: FieldRef<"FileVersion", 'String'>
    readonly projectId: FieldRef<"FileVersion", 'String'>
    readonly versionNumber: FieldRef<"FileVersion", 'Int'>
    readonly s3Path: FieldRef<"FileVersion", 'String'>
    readonly filesManifest: FieldRef<"FileVersion", 'Json'>
    readonly createdAt: FieldRef<"FileVersion", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * FileVersion findUnique
   */
  export type FileVersionFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FileVersion
     */
    select?: FileVersionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FileVersionInclude<ExtArgs> | null
    /**
     * Filter, which FileVersion to fetch.
     */
    where: FileVersionWhereUniqueInput
  }

  /**
   * FileVersion findUniqueOrThrow
   */
  export type FileVersionFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FileVersion
     */
    select?: FileVersionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FileVersionInclude<ExtArgs> | null
    /**
     * Filter, which FileVersion to fetch.
     */
    where: FileVersionWhereUniqueInput
  }

  /**
   * FileVersion findFirst
   */
  export type FileVersionFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FileVersion
     */
    select?: FileVersionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FileVersionInclude<ExtArgs> | null
    /**
     * Filter, which FileVersion to fetch.
     */
    where?: FileVersionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FileVersions to fetch.
     */
    orderBy?: FileVersionOrderByWithRelationInput | FileVersionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for FileVersions.
     */
    cursor?: FileVersionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FileVersions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FileVersions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of FileVersions.
     */
    distinct?: FileVersionScalarFieldEnum | FileVersionScalarFieldEnum[]
  }

  /**
   * FileVersion findFirstOrThrow
   */
  export type FileVersionFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FileVersion
     */
    select?: FileVersionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FileVersionInclude<ExtArgs> | null
    /**
     * Filter, which FileVersion to fetch.
     */
    where?: FileVersionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FileVersions to fetch.
     */
    orderBy?: FileVersionOrderByWithRelationInput | FileVersionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for FileVersions.
     */
    cursor?: FileVersionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FileVersions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FileVersions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of FileVersions.
     */
    distinct?: FileVersionScalarFieldEnum | FileVersionScalarFieldEnum[]
  }

  /**
   * FileVersion findMany
   */
  export type FileVersionFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FileVersion
     */
    select?: FileVersionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FileVersionInclude<ExtArgs> | null
    /**
     * Filter, which FileVersions to fetch.
     */
    where?: FileVersionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FileVersions to fetch.
     */
    orderBy?: FileVersionOrderByWithRelationInput | FileVersionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing FileVersions.
     */
    cursor?: FileVersionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FileVersions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FileVersions.
     */
    skip?: number
    distinct?: FileVersionScalarFieldEnum | FileVersionScalarFieldEnum[]
  }

  /**
   * FileVersion create
   */
  export type FileVersionCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FileVersion
     */
    select?: FileVersionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FileVersionInclude<ExtArgs> | null
    /**
     * The data needed to create a FileVersion.
     */
    data: XOR<FileVersionCreateInput, FileVersionUncheckedCreateInput>
  }

  /**
   * FileVersion createMany
   */
  export type FileVersionCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many FileVersions.
     */
    data: FileVersionCreateManyInput | FileVersionCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * FileVersion createManyAndReturn
   */
  export type FileVersionCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FileVersion
     */
    select?: FileVersionSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many FileVersions.
     */
    data: FileVersionCreateManyInput | FileVersionCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FileVersionIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * FileVersion update
   */
  export type FileVersionUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FileVersion
     */
    select?: FileVersionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FileVersionInclude<ExtArgs> | null
    /**
     * The data needed to update a FileVersion.
     */
    data: XOR<FileVersionUpdateInput, FileVersionUncheckedUpdateInput>
    /**
     * Choose, which FileVersion to update.
     */
    where: FileVersionWhereUniqueInput
  }

  /**
   * FileVersion updateMany
   */
  export type FileVersionUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update FileVersions.
     */
    data: XOR<FileVersionUpdateManyMutationInput, FileVersionUncheckedUpdateManyInput>
    /**
     * Filter which FileVersions to update
     */
    where?: FileVersionWhereInput
  }

  /**
   * FileVersion upsert
   */
  export type FileVersionUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FileVersion
     */
    select?: FileVersionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FileVersionInclude<ExtArgs> | null
    /**
     * The filter to search for the FileVersion to update in case it exists.
     */
    where: FileVersionWhereUniqueInput
    /**
     * In case the FileVersion found by the `where` argument doesn't exist, create a new FileVersion with this data.
     */
    create: XOR<FileVersionCreateInput, FileVersionUncheckedCreateInput>
    /**
     * In case the FileVersion was found with the provided `where` argument, update it with this data.
     */
    update: XOR<FileVersionUpdateInput, FileVersionUncheckedUpdateInput>
  }

  /**
   * FileVersion delete
   */
  export type FileVersionDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FileVersion
     */
    select?: FileVersionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FileVersionInclude<ExtArgs> | null
    /**
     * Filter which FileVersion to delete.
     */
    where: FileVersionWhereUniqueInput
  }

  /**
   * FileVersion deleteMany
   */
  export type FileVersionDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which FileVersions to delete
     */
    where?: FileVersionWhereInput
  }

  /**
   * FileVersion without action
   */
  export type FileVersionDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FileVersion
     */
    select?: FileVersionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FileVersionInclude<ExtArgs> | null
  }


  /**
   * Model ProjectChatMessages
   */

  export type AggregateProjectChatMessages = {
    _count: ProjectChatMessagesCountAggregateOutputType | null
    _min: ProjectChatMessagesMinAggregateOutputType | null
    _max: ProjectChatMessagesMaxAggregateOutputType | null
  }

  export type ProjectChatMessagesMinAggregateOutputType = {
    id: string | null
    message: string | null
    role: $Enums.MessageRole | null
    type: $Enums.MessageType | null
    projectId: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ProjectChatMessagesMaxAggregateOutputType = {
    id: string | null
    message: string | null
    role: $Enums.MessageRole | null
    type: $Enums.MessageType | null
    projectId: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ProjectChatMessagesCountAggregateOutputType = {
    id: number
    message: number
    role: number
    type: number
    projectId: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type ProjectChatMessagesMinAggregateInputType = {
    id?: true
    message?: true
    role?: true
    type?: true
    projectId?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ProjectChatMessagesMaxAggregateInputType = {
    id?: true
    message?: true
    role?: true
    type?: true
    projectId?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ProjectChatMessagesCountAggregateInputType = {
    id?: true
    message?: true
    role?: true
    type?: true
    projectId?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type ProjectChatMessagesAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ProjectChatMessages to aggregate.
     */
    where?: ProjectChatMessagesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProjectChatMessages to fetch.
     */
    orderBy?: ProjectChatMessagesOrderByWithRelationInput | ProjectChatMessagesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ProjectChatMessagesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProjectChatMessages from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProjectChatMessages.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ProjectChatMessages
    **/
    _count?: true | ProjectChatMessagesCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ProjectChatMessagesMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ProjectChatMessagesMaxAggregateInputType
  }

  export type GetProjectChatMessagesAggregateType<T extends ProjectChatMessagesAggregateArgs> = {
        [P in keyof T & keyof AggregateProjectChatMessages]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateProjectChatMessages[P]>
      : GetScalarType<T[P], AggregateProjectChatMessages[P]>
  }




  export type ProjectChatMessagesGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ProjectChatMessagesWhereInput
    orderBy?: ProjectChatMessagesOrderByWithAggregationInput | ProjectChatMessagesOrderByWithAggregationInput[]
    by: ProjectChatMessagesScalarFieldEnum[] | ProjectChatMessagesScalarFieldEnum
    having?: ProjectChatMessagesScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ProjectChatMessagesCountAggregateInputType | true
    _min?: ProjectChatMessagesMinAggregateInputType
    _max?: ProjectChatMessagesMaxAggregateInputType
  }

  export type ProjectChatMessagesGroupByOutputType = {
    id: string
    message: string
    role: $Enums.MessageRole
    type: $Enums.MessageType
    projectId: string
    createdAt: Date
    updatedAt: Date
    _count: ProjectChatMessagesCountAggregateOutputType | null
    _min: ProjectChatMessagesMinAggregateOutputType | null
    _max: ProjectChatMessagesMaxAggregateOutputType | null
  }

  type GetProjectChatMessagesGroupByPayload<T extends ProjectChatMessagesGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ProjectChatMessagesGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ProjectChatMessagesGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ProjectChatMessagesGroupByOutputType[P]>
            : GetScalarType<T[P], ProjectChatMessagesGroupByOutputType[P]>
        }
      >
    >


  export type ProjectChatMessagesSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    message?: boolean
    role?: boolean
    type?: boolean
    projectId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    Project?: boolean | ProjectDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["projectChatMessages"]>

  export type ProjectChatMessagesSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    message?: boolean
    role?: boolean
    type?: boolean
    projectId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    Project?: boolean | ProjectDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["projectChatMessages"]>

  export type ProjectChatMessagesSelectScalar = {
    id?: boolean
    message?: boolean
    role?: boolean
    type?: boolean
    projectId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type ProjectChatMessagesInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    Project?: boolean | ProjectDefaultArgs<ExtArgs>
  }
  export type ProjectChatMessagesIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    Project?: boolean | ProjectDefaultArgs<ExtArgs>
  }

  export type $ProjectChatMessagesPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ProjectChatMessages"
    objects: {
      Project: Prisma.$ProjectPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      message: string
      role: $Enums.MessageRole
      type: $Enums.MessageType
      projectId: string
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["projectChatMessages"]>
    composites: {}
  }

  type ProjectChatMessagesGetPayload<S extends boolean | null | undefined | ProjectChatMessagesDefaultArgs> = $Result.GetResult<Prisma.$ProjectChatMessagesPayload, S>

  type ProjectChatMessagesCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<ProjectChatMessagesFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: ProjectChatMessagesCountAggregateInputType | true
    }

  export interface ProjectChatMessagesDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ProjectChatMessages'], meta: { name: 'ProjectChatMessages' } }
    /**
     * Find zero or one ProjectChatMessages that matches the filter.
     * @param {ProjectChatMessagesFindUniqueArgs} args - Arguments to find a ProjectChatMessages
     * @example
     * // Get one ProjectChatMessages
     * const projectChatMessages = await prisma.projectChatMessages.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ProjectChatMessagesFindUniqueArgs>(args: SelectSubset<T, ProjectChatMessagesFindUniqueArgs<ExtArgs>>): Prisma__ProjectChatMessagesClient<$Result.GetResult<Prisma.$ProjectChatMessagesPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one ProjectChatMessages that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {ProjectChatMessagesFindUniqueOrThrowArgs} args - Arguments to find a ProjectChatMessages
     * @example
     * // Get one ProjectChatMessages
     * const projectChatMessages = await prisma.projectChatMessages.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ProjectChatMessagesFindUniqueOrThrowArgs>(args: SelectSubset<T, ProjectChatMessagesFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ProjectChatMessagesClient<$Result.GetResult<Prisma.$ProjectChatMessagesPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first ProjectChatMessages that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectChatMessagesFindFirstArgs} args - Arguments to find a ProjectChatMessages
     * @example
     * // Get one ProjectChatMessages
     * const projectChatMessages = await prisma.projectChatMessages.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ProjectChatMessagesFindFirstArgs>(args?: SelectSubset<T, ProjectChatMessagesFindFirstArgs<ExtArgs>>): Prisma__ProjectChatMessagesClient<$Result.GetResult<Prisma.$ProjectChatMessagesPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first ProjectChatMessages that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectChatMessagesFindFirstOrThrowArgs} args - Arguments to find a ProjectChatMessages
     * @example
     * // Get one ProjectChatMessages
     * const projectChatMessages = await prisma.projectChatMessages.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ProjectChatMessagesFindFirstOrThrowArgs>(args?: SelectSubset<T, ProjectChatMessagesFindFirstOrThrowArgs<ExtArgs>>): Prisma__ProjectChatMessagesClient<$Result.GetResult<Prisma.$ProjectChatMessagesPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more ProjectChatMessages that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectChatMessagesFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ProjectChatMessages
     * const projectChatMessages = await prisma.projectChatMessages.findMany()
     * 
     * // Get first 10 ProjectChatMessages
     * const projectChatMessages = await prisma.projectChatMessages.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const projectChatMessagesWithIdOnly = await prisma.projectChatMessages.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ProjectChatMessagesFindManyArgs>(args?: SelectSubset<T, ProjectChatMessagesFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProjectChatMessagesPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a ProjectChatMessages.
     * @param {ProjectChatMessagesCreateArgs} args - Arguments to create a ProjectChatMessages.
     * @example
     * // Create one ProjectChatMessages
     * const ProjectChatMessages = await prisma.projectChatMessages.create({
     *   data: {
     *     // ... data to create a ProjectChatMessages
     *   }
     * })
     * 
     */
    create<T extends ProjectChatMessagesCreateArgs>(args: SelectSubset<T, ProjectChatMessagesCreateArgs<ExtArgs>>): Prisma__ProjectChatMessagesClient<$Result.GetResult<Prisma.$ProjectChatMessagesPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many ProjectChatMessages.
     * @param {ProjectChatMessagesCreateManyArgs} args - Arguments to create many ProjectChatMessages.
     * @example
     * // Create many ProjectChatMessages
     * const projectChatMessages = await prisma.projectChatMessages.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ProjectChatMessagesCreateManyArgs>(args?: SelectSubset<T, ProjectChatMessagesCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many ProjectChatMessages and returns the data saved in the database.
     * @param {ProjectChatMessagesCreateManyAndReturnArgs} args - Arguments to create many ProjectChatMessages.
     * @example
     * // Create many ProjectChatMessages
     * const projectChatMessages = await prisma.projectChatMessages.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many ProjectChatMessages and only return the `id`
     * const projectChatMessagesWithIdOnly = await prisma.projectChatMessages.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ProjectChatMessagesCreateManyAndReturnArgs>(args?: SelectSubset<T, ProjectChatMessagesCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProjectChatMessagesPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a ProjectChatMessages.
     * @param {ProjectChatMessagesDeleteArgs} args - Arguments to delete one ProjectChatMessages.
     * @example
     * // Delete one ProjectChatMessages
     * const ProjectChatMessages = await prisma.projectChatMessages.delete({
     *   where: {
     *     // ... filter to delete one ProjectChatMessages
     *   }
     * })
     * 
     */
    delete<T extends ProjectChatMessagesDeleteArgs>(args: SelectSubset<T, ProjectChatMessagesDeleteArgs<ExtArgs>>): Prisma__ProjectChatMessagesClient<$Result.GetResult<Prisma.$ProjectChatMessagesPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one ProjectChatMessages.
     * @param {ProjectChatMessagesUpdateArgs} args - Arguments to update one ProjectChatMessages.
     * @example
     * // Update one ProjectChatMessages
     * const projectChatMessages = await prisma.projectChatMessages.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ProjectChatMessagesUpdateArgs>(args: SelectSubset<T, ProjectChatMessagesUpdateArgs<ExtArgs>>): Prisma__ProjectChatMessagesClient<$Result.GetResult<Prisma.$ProjectChatMessagesPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more ProjectChatMessages.
     * @param {ProjectChatMessagesDeleteManyArgs} args - Arguments to filter ProjectChatMessages to delete.
     * @example
     * // Delete a few ProjectChatMessages
     * const { count } = await prisma.projectChatMessages.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ProjectChatMessagesDeleteManyArgs>(args?: SelectSubset<T, ProjectChatMessagesDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ProjectChatMessages.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectChatMessagesUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ProjectChatMessages
     * const projectChatMessages = await prisma.projectChatMessages.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ProjectChatMessagesUpdateManyArgs>(args: SelectSubset<T, ProjectChatMessagesUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one ProjectChatMessages.
     * @param {ProjectChatMessagesUpsertArgs} args - Arguments to update or create a ProjectChatMessages.
     * @example
     * // Update or create a ProjectChatMessages
     * const projectChatMessages = await prisma.projectChatMessages.upsert({
     *   create: {
     *     // ... data to create a ProjectChatMessages
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ProjectChatMessages we want to update
     *   }
     * })
     */
    upsert<T extends ProjectChatMessagesUpsertArgs>(args: SelectSubset<T, ProjectChatMessagesUpsertArgs<ExtArgs>>): Prisma__ProjectChatMessagesClient<$Result.GetResult<Prisma.$ProjectChatMessagesPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of ProjectChatMessages.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectChatMessagesCountArgs} args - Arguments to filter ProjectChatMessages to count.
     * @example
     * // Count the number of ProjectChatMessages
     * const count = await prisma.projectChatMessages.count({
     *   where: {
     *     // ... the filter for the ProjectChatMessages we want to count
     *   }
     * })
    **/
    count<T extends ProjectChatMessagesCountArgs>(
      args?: Subset<T, ProjectChatMessagesCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ProjectChatMessagesCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ProjectChatMessages.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectChatMessagesAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends ProjectChatMessagesAggregateArgs>(args: Subset<T, ProjectChatMessagesAggregateArgs>): Prisma.PrismaPromise<GetProjectChatMessagesAggregateType<T>>

    /**
     * Group by ProjectChatMessages.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectChatMessagesGroupByArgs} args - Group by arguments.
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
      T extends ProjectChatMessagesGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ProjectChatMessagesGroupByArgs['orderBy'] }
        : { orderBy?: ProjectChatMessagesGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, ProjectChatMessagesGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetProjectChatMessagesGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ProjectChatMessages model
   */
  readonly fields: ProjectChatMessagesFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ProjectChatMessages.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ProjectChatMessagesClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    Project<T extends ProjectDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ProjectDefaultArgs<ExtArgs>>): Prisma__ProjectClient<$Result.GetResult<Prisma.$ProjectPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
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
   * Fields of the ProjectChatMessages model
   */ 
  interface ProjectChatMessagesFieldRefs {
    readonly id: FieldRef<"ProjectChatMessages", 'String'>
    readonly message: FieldRef<"ProjectChatMessages", 'String'>
    readonly role: FieldRef<"ProjectChatMessages", 'MessageRole'>
    readonly type: FieldRef<"ProjectChatMessages", 'MessageType'>
    readonly projectId: FieldRef<"ProjectChatMessages", 'String'>
    readonly createdAt: FieldRef<"ProjectChatMessages", 'DateTime'>
    readonly updatedAt: FieldRef<"ProjectChatMessages", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * ProjectChatMessages findUnique
   */
  export type ProjectChatMessagesFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectChatMessages
     */
    select?: ProjectChatMessagesSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectChatMessagesInclude<ExtArgs> | null
    /**
     * Filter, which ProjectChatMessages to fetch.
     */
    where: ProjectChatMessagesWhereUniqueInput
  }

  /**
   * ProjectChatMessages findUniqueOrThrow
   */
  export type ProjectChatMessagesFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectChatMessages
     */
    select?: ProjectChatMessagesSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectChatMessagesInclude<ExtArgs> | null
    /**
     * Filter, which ProjectChatMessages to fetch.
     */
    where: ProjectChatMessagesWhereUniqueInput
  }

  /**
   * ProjectChatMessages findFirst
   */
  export type ProjectChatMessagesFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectChatMessages
     */
    select?: ProjectChatMessagesSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectChatMessagesInclude<ExtArgs> | null
    /**
     * Filter, which ProjectChatMessages to fetch.
     */
    where?: ProjectChatMessagesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProjectChatMessages to fetch.
     */
    orderBy?: ProjectChatMessagesOrderByWithRelationInput | ProjectChatMessagesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ProjectChatMessages.
     */
    cursor?: ProjectChatMessagesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProjectChatMessages from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProjectChatMessages.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ProjectChatMessages.
     */
    distinct?: ProjectChatMessagesScalarFieldEnum | ProjectChatMessagesScalarFieldEnum[]
  }

  /**
   * ProjectChatMessages findFirstOrThrow
   */
  export type ProjectChatMessagesFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectChatMessages
     */
    select?: ProjectChatMessagesSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectChatMessagesInclude<ExtArgs> | null
    /**
     * Filter, which ProjectChatMessages to fetch.
     */
    where?: ProjectChatMessagesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProjectChatMessages to fetch.
     */
    orderBy?: ProjectChatMessagesOrderByWithRelationInput | ProjectChatMessagesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ProjectChatMessages.
     */
    cursor?: ProjectChatMessagesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProjectChatMessages from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProjectChatMessages.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ProjectChatMessages.
     */
    distinct?: ProjectChatMessagesScalarFieldEnum | ProjectChatMessagesScalarFieldEnum[]
  }

  /**
   * ProjectChatMessages findMany
   */
  export type ProjectChatMessagesFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectChatMessages
     */
    select?: ProjectChatMessagesSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectChatMessagesInclude<ExtArgs> | null
    /**
     * Filter, which ProjectChatMessages to fetch.
     */
    where?: ProjectChatMessagesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProjectChatMessages to fetch.
     */
    orderBy?: ProjectChatMessagesOrderByWithRelationInput | ProjectChatMessagesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ProjectChatMessages.
     */
    cursor?: ProjectChatMessagesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProjectChatMessages from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProjectChatMessages.
     */
    skip?: number
    distinct?: ProjectChatMessagesScalarFieldEnum | ProjectChatMessagesScalarFieldEnum[]
  }

  /**
   * ProjectChatMessages create
   */
  export type ProjectChatMessagesCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectChatMessages
     */
    select?: ProjectChatMessagesSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectChatMessagesInclude<ExtArgs> | null
    /**
     * The data needed to create a ProjectChatMessages.
     */
    data: XOR<ProjectChatMessagesCreateInput, ProjectChatMessagesUncheckedCreateInput>
  }

  /**
   * ProjectChatMessages createMany
   */
  export type ProjectChatMessagesCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ProjectChatMessages.
     */
    data: ProjectChatMessagesCreateManyInput | ProjectChatMessagesCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ProjectChatMessages createManyAndReturn
   */
  export type ProjectChatMessagesCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectChatMessages
     */
    select?: ProjectChatMessagesSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many ProjectChatMessages.
     */
    data: ProjectChatMessagesCreateManyInput | ProjectChatMessagesCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectChatMessagesIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * ProjectChatMessages update
   */
  export type ProjectChatMessagesUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectChatMessages
     */
    select?: ProjectChatMessagesSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectChatMessagesInclude<ExtArgs> | null
    /**
     * The data needed to update a ProjectChatMessages.
     */
    data: XOR<ProjectChatMessagesUpdateInput, ProjectChatMessagesUncheckedUpdateInput>
    /**
     * Choose, which ProjectChatMessages to update.
     */
    where: ProjectChatMessagesWhereUniqueInput
  }

  /**
   * ProjectChatMessages updateMany
   */
  export type ProjectChatMessagesUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ProjectChatMessages.
     */
    data: XOR<ProjectChatMessagesUpdateManyMutationInput, ProjectChatMessagesUncheckedUpdateManyInput>
    /**
     * Filter which ProjectChatMessages to update
     */
    where?: ProjectChatMessagesWhereInput
  }

  /**
   * ProjectChatMessages upsert
   */
  export type ProjectChatMessagesUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectChatMessages
     */
    select?: ProjectChatMessagesSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectChatMessagesInclude<ExtArgs> | null
    /**
     * The filter to search for the ProjectChatMessages to update in case it exists.
     */
    where: ProjectChatMessagesWhereUniqueInput
    /**
     * In case the ProjectChatMessages found by the `where` argument doesn't exist, create a new ProjectChatMessages with this data.
     */
    create: XOR<ProjectChatMessagesCreateInput, ProjectChatMessagesUncheckedCreateInput>
    /**
     * In case the ProjectChatMessages was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ProjectChatMessagesUpdateInput, ProjectChatMessagesUncheckedUpdateInput>
  }

  /**
   * ProjectChatMessages delete
   */
  export type ProjectChatMessagesDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectChatMessages
     */
    select?: ProjectChatMessagesSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectChatMessagesInclude<ExtArgs> | null
    /**
     * Filter which ProjectChatMessages to delete.
     */
    where: ProjectChatMessagesWhereUniqueInput
  }

  /**
   * ProjectChatMessages deleteMany
   */
  export type ProjectChatMessagesDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ProjectChatMessages to delete
     */
    where?: ProjectChatMessagesWhereInput
  }

  /**
   * ProjectChatMessages without action
   */
  export type ProjectChatMessagesDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectChatMessages
     */
    select?: ProjectChatMessagesSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectChatMessagesInclude<ExtArgs> | null
  }


  /**
   * Model ProjectDB
   */

  export type AggregateProjectDB = {
    _count: ProjectDBCountAggregateOutputType | null
    _min: ProjectDBMinAggregateOutputType | null
    _max: ProjectDBMaxAggregateOutputType | null
  }

  export type ProjectDBMinAggregateOutputType = {
    id: string | null
    projectId: string | null
    dbProvider: string | null
    dbUrl: string | null
    isSchemaSynced: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ProjectDBMaxAggregateOutputType = {
    id: string | null
    projectId: string | null
    dbProvider: string | null
    dbUrl: string | null
    isSchemaSynced: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ProjectDBCountAggregateOutputType = {
    id: number
    projectId: number
    dbProvider: number
    dbUrl: number
    isSchemaSynced: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type ProjectDBMinAggregateInputType = {
    id?: true
    projectId?: true
    dbProvider?: true
    dbUrl?: true
    isSchemaSynced?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ProjectDBMaxAggregateInputType = {
    id?: true
    projectId?: true
    dbProvider?: true
    dbUrl?: true
    isSchemaSynced?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ProjectDBCountAggregateInputType = {
    id?: true
    projectId?: true
    dbProvider?: true
    dbUrl?: true
    isSchemaSynced?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type ProjectDBAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ProjectDB to aggregate.
     */
    where?: ProjectDBWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProjectDBS to fetch.
     */
    orderBy?: ProjectDBOrderByWithRelationInput | ProjectDBOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ProjectDBWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProjectDBS from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProjectDBS.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ProjectDBS
    **/
    _count?: true | ProjectDBCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ProjectDBMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ProjectDBMaxAggregateInputType
  }

  export type GetProjectDBAggregateType<T extends ProjectDBAggregateArgs> = {
        [P in keyof T & keyof AggregateProjectDB]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateProjectDB[P]>
      : GetScalarType<T[P], AggregateProjectDB[P]>
  }




  export type ProjectDBGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ProjectDBWhereInput
    orderBy?: ProjectDBOrderByWithAggregationInput | ProjectDBOrderByWithAggregationInput[]
    by: ProjectDBScalarFieldEnum[] | ProjectDBScalarFieldEnum
    having?: ProjectDBScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ProjectDBCountAggregateInputType | true
    _min?: ProjectDBMinAggregateInputType
    _max?: ProjectDBMaxAggregateInputType
  }

  export type ProjectDBGroupByOutputType = {
    id: string
    projectId: string
    dbProvider: string
    dbUrl: string
    isSchemaSynced: boolean
    createdAt: Date
    updatedAt: Date
    _count: ProjectDBCountAggregateOutputType | null
    _min: ProjectDBMinAggregateOutputType | null
    _max: ProjectDBMaxAggregateOutputType | null
  }

  type GetProjectDBGroupByPayload<T extends ProjectDBGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ProjectDBGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ProjectDBGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ProjectDBGroupByOutputType[P]>
            : GetScalarType<T[P], ProjectDBGroupByOutputType[P]>
        }
      >
    >


  export type ProjectDBSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    projectId?: boolean
    dbProvider?: boolean
    dbUrl?: boolean
    isSchemaSynced?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    Project?: boolean | ProjectDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["projectDB"]>

  export type ProjectDBSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    projectId?: boolean
    dbProvider?: boolean
    dbUrl?: boolean
    isSchemaSynced?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    Project?: boolean | ProjectDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["projectDB"]>

  export type ProjectDBSelectScalar = {
    id?: boolean
    projectId?: boolean
    dbProvider?: boolean
    dbUrl?: boolean
    isSchemaSynced?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type ProjectDBInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    Project?: boolean | ProjectDefaultArgs<ExtArgs>
  }
  export type ProjectDBIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    Project?: boolean | ProjectDefaultArgs<ExtArgs>
  }

  export type $ProjectDBPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ProjectDB"
    objects: {
      Project: Prisma.$ProjectPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      projectId: string
      dbProvider: string
      dbUrl: string
      isSchemaSynced: boolean
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["projectDB"]>
    composites: {}
  }

  type ProjectDBGetPayload<S extends boolean | null | undefined | ProjectDBDefaultArgs> = $Result.GetResult<Prisma.$ProjectDBPayload, S>

  type ProjectDBCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<ProjectDBFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: ProjectDBCountAggregateInputType | true
    }

  export interface ProjectDBDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ProjectDB'], meta: { name: 'ProjectDB' } }
    /**
     * Find zero or one ProjectDB that matches the filter.
     * @param {ProjectDBFindUniqueArgs} args - Arguments to find a ProjectDB
     * @example
     * // Get one ProjectDB
     * const projectDB = await prisma.projectDB.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ProjectDBFindUniqueArgs>(args: SelectSubset<T, ProjectDBFindUniqueArgs<ExtArgs>>): Prisma__ProjectDBClient<$Result.GetResult<Prisma.$ProjectDBPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one ProjectDB that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {ProjectDBFindUniqueOrThrowArgs} args - Arguments to find a ProjectDB
     * @example
     * // Get one ProjectDB
     * const projectDB = await prisma.projectDB.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ProjectDBFindUniqueOrThrowArgs>(args: SelectSubset<T, ProjectDBFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ProjectDBClient<$Result.GetResult<Prisma.$ProjectDBPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first ProjectDB that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectDBFindFirstArgs} args - Arguments to find a ProjectDB
     * @example
     * // Get one ProjectDB
     * const projectDB = await prisma.projectDB.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ProjectDBFindFirstArgs>(args?: SelectSubset<T, ProjectDBFindFirstArgs<ExtArgs>>): Prisma__ProjectDBClient<$Result.GetResult<Prisma.$ProjectDBPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first ProjectDB that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectDBFindFirstOrThrowArgs} args - Arguments to find a ProjectDB
     * @example
     * // Get one ProjectDB
     * const projectDB = await prisma.projectDB.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ProjectDBFindFirstOrThrowArgs>(args?: SelectSubset<T, ProjectDBFindFirstOrThrowArgs<ExtArgs>>): Prisma__ProjectDBClient<$Result.GetResult<Prisma.$ProjectDBPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more ProjectDBS that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectDBFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ProjectDBS
     * const projectDBS = await prisma.projectDB.findMany()
     * 
     * // Get first 10 ProjectDBS
     * const projectDBS = await prisma.projectDB.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const projectDBWithIdOnly = await prisma.projectDB.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ProjectDBFindManyArgs>(args?: SelectSubset<T, ProjectDBFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProjectDBPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a ProjectDB.
     * @param {ProjectDBCreateArgs} args - Arguments to create a ProjectDB.
     * @example
     * // Create one ProjectDB
     * const ProjectDB = await prisma.projectDB.create({
     *   data: {
     *     // ... data to create a ProjectDB
     *   }
     * })
     * 
     */
    create<T extends ProjectDBCreateArgs>(args: SelectSubset<T, ProjectDBCreateArgs<ExtArgs>>): Prisma__ProjectDBClient<$Result.GetResult<Prisma.$ProjectDBPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many ProjectDBS.
     * @param {ProjectDBCreateManyArgs} args - Arguments to create many ProjectDBS.
     * @example
     * // Create many ProjectDBS
     * const projectDB = await prisma.projectDB.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ProjectDBCreateManyArgs>(args?: SelectSubset<T, ProjectDBCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many ProjectDBS and returns the data saved in the database.
     * @param {ProjectDBCreateManyAndReturnArgs} args - Arguments to create many ProjectDBS.
     * @example
     * // Create many ProjectDBS
     * const projectDB = await prisma.projectDB.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many ProjectDBS and only return the `id`
     * const projectDBWithIdOnly = await prisma.projectDB.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ProjectDBCreateManyAndReturnArgs>(args?: SelectSubset<T, ProjectDBCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProjectDBPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a ProjectDB.
     * @param {ProjectDBDeleteArgs} args - Arguments to delete one ProjectDB.
     * @example
     * // Delete one ProjectDB
     * const ProjectDB = await prisma.projectDB.delete({
     *   where: {
     *     // ... filter to delete one ProjectDB
     *   }
     * })
     * 
     */
    delete<T extends ProjectDBDeleteArgs>(args: SelectSubset<T, ProjectDBDeleteArgs<ExtArgs>>): Prisma__ProjectDBClient<$Result.GetResult<Prisma.$ProjectDBPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one ProjectDB.
     * @param {ProjectDBUpdateArgs} args - Arguments to update one ProjectDB.
     * @example
     * // Update one ProjectDB
     * const projectDB = await prisma.projectDB.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ProjectDBUpdateArgs>(args: SelectSubset<T, ProjectDBUpdateArgs<ExtArgs>>): Prisma__ProjectDBClient<$Result.GetResult<Prisma.$ProjectDBPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more ProjectDBS.
     * @param {ProjectDBDeleteManyArgs} args - Arguments to filter ProjectDBS to delete.
     * @example
     * // Delete a few ProjectDBS
     * const { count } = await prisma.projectDB.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ProjectDBDeleteManyArgs>(args?: SelectSubset<T, ProjectDBDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ProjectDBS.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectDBUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ProjectDBS
     * const projectDB = await prisma.projectDB.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ProjectDBUpdateManyArgs>(args: SelectSubset<T, ProjectDBUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one ProjectDB.
     * @param {ProjectDBUpsertArgs} args - Arguments to update or create a ProjectDB.
     * @example
     * // Update or create a ProjectDB
     * const projectDB = await prisma.projectDB.upsert({
     *   create: {
     *     // ... data to create a ProjectDB
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ProjectDB we want to update
     *   }
     * })
     */
    upsert<T extends ProjectDBUpsertArgs>(args: SelectSubset<T, ProjectDBUpsertArgs<ExtArgs>>): Prisma__ProjectDBClient<$Result.GetResult<Prisma.$ProjectDBPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of ProjectDBS.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectDBCountArgs} args - Arguments to filter ProjectDBS to count.
     * @example
     * // Count the number of ProjectDBS
     * const count = await prisma.projectDB.count({
     *   where: {
     *     // ... the filter for the ProjectDBS we want to count
     *   }
     * })
    **/
    count<T extends ProjectDBCountArgs>(
      args?: Subset<T, ProjectDBCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ProjectDBCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ProjectDB.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectDBAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends ProjectDBAggregateArgs>(args: Subset<T, ProjectDBAggregateArgs>): Prisma.PrismaPromise<GetProjectDBAggregateType<T>>

    /**
     * Group by ProjectDB.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectDBGroupByArgs} args - Group by arguments.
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
      T extends ProjectDBGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ProjectDBGroupByArgs['orderBy'] }
        : { orderBy?: ProjectDBGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, ProjectDBGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetProjectDBGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ProjectDB model
   */
  readonly fields: ProjectDBFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ProjectDB.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ProjectDBClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    Project<T extends ProjectDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ProjectDefaultArgs<ExtArgs>>): Prisma__ProjectClient<$Result.GetResult<Prisma.$ProjectPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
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
   * Fields of the ProjectDB model
   */ 
  interface ProjectDBFieldRefs {
    readonly id: FieldRef<"ProjectDB", 'String'>
    readonly projectId: FieldRef<"ProjectDB", 'String'>
    readonly dbProvider: FieldRef<"ProjectDB", 'String'>
    readonly dbUrl: FieldRef<"ProjectDB", 'String'>
    readonly isSchemaSynced: FieldRef<"ProjectDB", 'Boolean'>
    readonly createdAt: FieldRef<"ProjectDB", 'DateTime'>
    readonly updatedAt: FieldRef<"ProjectDB", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * ProjectDB findUnique
   */
  export type ProjectDBFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectDB
     */
    select?: ProjectDBSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectDBInclude<ExtArgs> | null
    /**
     * Filter, which ProjectDB to fetch.
     */
    where: ProjectDBWhereUniqueInput
  }

  /**
   * ProjectDB findUniqueOrThrow
   */
  export type ProjectDBFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectDB
     */
    select?: ProjectDBSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectDBInclude<ExtArgs> | null
    /**
     * Filter, which ProjectDB to fetch.
     */
    where: ProjectDBWhereUniqueInput
  }

  /**
   * ProjectDB findFirst
   */
  export type ProjectDBFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectDB
     */
    select?: ProjectDBSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectDBInclude<ExtArgs> | null
    /**
     * Filter, which ProjectDB to fetch.
     */
    where?: ProjectDBWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProjectDBS to fetch.
     */
    orderBy?: ProjectDBOrderByWithRelationInput | ProjectDBOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ProjectDBS.
     */
    cursor?: ProjectDBWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProjectDBS from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProjectDBS.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ProjectDBS.
     */
    distinct?: ProjectDBScalarFieldEnum | ProjectDBScalarFieldEnum[]
  }

  /**
   * ProjectDB findFirstOrThrow
   */
  export type ProjectDBFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectDB
     */
    select?: ProjectDBSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectDBInclude<ExtArgs> | null
    /**
     * Filter, which ProjectDB to fetch.
     */
    where?: ProjectDBWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProjectDBS to fetch.
     */
    orderBy?: ProjectDBOrderByWithRelationInput | ProjectDBOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ProjectDBS.
     */
    cursor?: ProjectDBWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProjectDBS from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProjectDBS.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ProjectDBS.
     */
    distinct?: ProjectDBScalarFieldEnum | ProjectDBScalarFieldEnum[]
  }

  /**
   * ProjectDB findMany
   */
  export type ProjectDBFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectDB
     */
    select?: ProjectDBSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectDBInclude<ExtArgs> | null
    /**
     * Filter, which ProjectDBS to fetch.
     */
    where?: ProjectDBWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProjectDBS to fetch.
     */
    orderBy?: ProjectDBOrderByWithRelationInput | ProjectDBOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ProjectDBS.
     */
    cursor?: ProjectDBWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProjectDBS from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProjectDBS.
     */
    skip?: number
    distinct?: ProjectDBScalarFieldEnum | ProjectDBScalarFieldEnum[]
  }

  /**
   * ProjectDB create
   */
  export type ProjectDBCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectDB
     */
    select?: ProjectDBSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectDBInclude<ExtArgs> | null
    /**
     * The data needed to create a ProjectDB.
     */
    data: XOR<ProjectDBCreateInput, ProjectDBUncheckedCreateInput>
  }

  /**
   * ProjectDB createMany
   */
  export type ProjectDBCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ProjectDBS.
     */
    data: ProjectDBCreateManyInput | ProjectDBCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ProjectDB createManyAndReturn
   */
  export type ProjectDBCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectDB
     */
    select?: ProjectDBSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many ProjectDBS.
     */
    data: ProjectDBCreateManyInput | ProjectDBCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectDBIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * ProjectDB update
   */
  export type ProjectDBUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectDB
     */
    select?: ProjectDBSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectDBInclude<ExtArgs> | null
    /**
     * The data needed to update a ProjectDB.
     */
    data: XOR<ProjectDBUpdateInput, ProjectDBUncheckedUpdateInput>
    /**
     * Choose, which ProjectDB to update.
     */
    where: ProjectDBWhereUniqueInput
  }

  /**
   * ProjectDB updateMany
   */
  export type ProjectDBUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ProjectDBS.
     */
    data: XOR<ProjectDBUpdateManyMutationInput, ProjectDBUncheckedUpdateManyInput>
    /**
     * Filter which ProjectDBS to update
     */
    where?: ProjectDBWhereInput
  }

  /**
   * ProjectDB upsert
   */
  export type ProjectDBUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectDB
     */
    select?: ProjectDBSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectDBInclude<ExtArgs> | null
    /**
     * The filter to search for the ProjectDB to update in case it exists.
     */
    where: ProjectDBWhereUniqueInput
    /**
     * In case the ProjectDB found by the `where` argument doesn't exist, create a new ProjectDB with this data.
     */
    create: XOR<ProjectDBCreateInput, ProjectDBUncheckedCreateInput>
    /**
     * In case the ProjectDB was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ProjectDBUpdateInput, ProjectDBUncheckedUpdateInput>
  }

  /**
   * ProjectDB delete
   */
  export type ProjectDBDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectDB
     */
    select?: ProjectDBSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectDBInclude<ExtArgs> | null
    /**
     * Filter which ProjectDB to delete.
     */
    where: ProjectDBWhereUniqueInput
  }

  /**
   * ProjectDB deleteMany
   */
  export type ProjectDBDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ProjectDBS to delete
     */
    where?: ProjectDBWhereInput
  }

  /**
   * ProjectDB without action
   */
  export type ProjectDBDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectDB
     */
    select?: ProjectDBSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectDBInclude<ExtArgs> | null
  }


  /**
   * Model ProjectS3Service
   */

  export type AggregateProjectS3Service = {
    _count: ProjectS3ServiceCountAggregateOutputType | null
    _avg: ProjectS3ServiceAvgAggregateOutputType | null
    _sum: ProjectS3ServiceSumAggregateOutputType | null
    _min: ProjectS3ServiceMinAggregateOutputType | null
    _max: ProjectS3ServiceMaxAggregateOutputType | null
  }

  export type ProjectS3ServiceAvgAggregateOutputType = {
    lastGoodVersion: number | null
    latestVersion: number | null
  }

  export type ProjectS3ServiceSumAggregateOutputType = {
    lastGoodVersion: number | null
    latestVersion: number | null
  }

  export type ProjectS3ServiceMinAggregateOutputType = {
    id: string | null
    projectId: string | null
    s3BucketPath: string | null
    lastGoodVersion: number | null
    hasInitialSync: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
    latestVersion: number | null
  }

  export type ProjectS3ServiceMaxAggregateOutputType = {
    id: string | null
    projectId: string | null
    s3BucketPath: string | null
    lastGoodVersion: number | null
    hasInitialSync: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
    latestVersion: number | null
  }

  export type ProjectS3ServiceCountAggregateOutputType = {
    id: number
    projectId: number
    s3BucketPath: number
    lastGoodVersion: number
    hasInitialSync: number
    createdAt: number
    updatedAt: number
    latestVersion: number
    _all: number
  }


  export type ProjectS3ServiceAvgAggregateInputType = {
    lastGoodVersion?: true
    latestVersion?: true
  }

  export type ProjectS3ServiceSumAggregateInputType = {
    lastGoodVersion?: true
    latestVersion?: true
  }

  export type ProjectS3ServiceMinAggregateInputType = {
    id?: true
    projectId?: true
    s3BucketPath?: true
    lastGoodVersion?: true
    hasInitialSync?: true
    createdAt?: true
    updatedAt?: true
    latestVersion?: true
  }

  export type ProjectS3ServiceMaxAggregateInputType = {
    id?: true
    projectId?: true
    s3BucketPath?: true
    lastGoodVersion?: true
    hasInitialSync?: true
    createdAt?: true
    updatedAt?: true
    latestVersion?: true
  }

  export type ProjectS3ServiceCountAggregateInputType = {
    id?: true
    projectId?: true
    s3BucketPath?: true
    lastGoodVersion?: true
    hasInitialSync?: true
    createdAt?: true
    updatedAt?: true
    latestVersion?: true
    _all?: true
  }

  export type ProjectS3ServiceAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ProjectS3Service to aggregate.
     */
    where?: ProjectS3ServiceWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProjectS3Services to fetch.
     */
    orderBy?: ProjectS3ServiceOrderByWithRelationInput | ProjectS3ServiceOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ProjectS3ServiceWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProjectS3Services from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProjectS3Services.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ProjectS3Services
    **/
    _count?: true | ProjectS3ServiceCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ProjectS3ServiceAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ProjectS3ServiceSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ProjectS3ServiceMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ProjectS3ServiceMaxAggregateInputType
  }

  export type GetProjectS3ServiceAggregateType<T extends ProjectS3ServiceAggregateArgs> = {
        [P in keyof T & keyof AggregateProjectS3Service]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateProjectS3Service[P]>
      : GetScalarType<T[P], AggregateProjectS3Service[P]>
  }




  export type ProjectS3ServiceGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ProjectS3ServiceWhereInput
    orderBy?: ProjectS3ServiceOrderByWithAggregationInput | ProjectS3ServiceOrderByWithAggregationInput[]
    by: ProjectS3ServiceScalarFieldEnum[] | ProjectS3ServiceScalarFieldEnum
    having?: ProjectS3ServiceScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ProjectS3ServiceCountAggregateInputType | true
    _avg?: ProjectS3ServiceAvgAggregateInputType
    _sum?: ProjectS3ServiceSumAggregateInputType
    _min?: ProjectS3ServiceMinAggregateInputType
    _max?: ProjectS3ServiceMaxAggregateInputType
  }

  export type ProjectS3ServiceGroupByOutputType = {
    id: string
    projectId: string
    s3BucketPath: string
    lastGoodVersion: number
    hasInitialSync: boolean
    createdAt: Date
    updatedAt: Date
    latestVersion: number
    _count: ProjectS3ServiceCountAggregateOutputType | null
    _avg: ProjectS3ServiceAvgAggregateOutputType | null
    _sum: ProjectS3ServiceSumAggregateOutputType | null
    _min: ProjectS3ServiceMinAggregateOutputType | null
    _max: ProjectS3ServiceMaxAggregateOutputType | null
  }

  type GetProjectS3ServiceGroupByPayload<T extends ProjectS3ServiceGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ProjectS3ServiceGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ProjectS3ServiceGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ProjectS3ServiceGroupByOutputType[P]>
            : GetScalarType<T[P], ProjectS3ServiceGroupByOutputType[P]>
        }
      >
    >


  export type ProjectS3ServiceSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    projectId?: boolean
    s3BucketPath?: boolean
    lastGoodVersion?: boolean
    hasInitialSync?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    latestVersion?: boolean
    Project?: boolean | ProjectDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["projectS3Service"]>

  export type ProjectS3ServiceSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    projectId?: boolean
    s3BucketPath?: boolean
    lastGoodVersion?: boolean
    hasInitialSync?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    latestVersion?: boolean
    Project?: boolean | ProjectDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["projectS3Service"]>

  export type ProjectS3ServiceSelectScalar = {
    id?: boolean
    projectId?: boolean
    s3BucketPath?: boolean
    lastGoodVersion?: boolean
    hasInitialSync?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    latestVersion?: boolean
  }

  export type ProjectS3ServiceInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    Project?: boolean | ProjectDefaultArgs<ExtArgs>
  }
  export type ProjectS3ServiceIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    Project?: boolean | ProjectDefaultArgs<ExtArgs>
  }

  export type $ProjectS3ServicePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ProjectS3Service"
    objects: {
      Project: Prisma.$ProjectPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      projectId: string
      s3BucketPath: string
      lastGoodVersion: number
      hasInitialSync: boolean
      createdAt: Date
      updatedAt: Date
      latestVersion: number
    }, ExtArgs["result"]["projectS3Service"]>
    composites: {}
  }

  type ProjectS3ServiceGetPayload<S extends boolean | null | undefined | ProjectS3ServiceDefaultArgs> = $Result.GetResult<Prisma.$ProjectS3ServicePayload, S>

  type ProjectS3ServiceCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<ProjectS3ServiceFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: ProjectS3ServiceCountAggregateInputType | true
    }

  export interface ProjectS3ServiceDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ProjectS3Service'], meta: { name: 'ProjectS3Service' } }
    /**
     * Find zero or one ProjectS3Service that matches the filter.
     * @param {ProjectS3ServiceFindUniqueArgs} args - Arguments to find a ProjectS3Service
     * @example
     * // Get one ProjectS3Service
     * const projectS3Service = await prisma.projectS3Service.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ProjectS3ServiceFindUniqueArgs>(args: SelectSubset<T, ProjectS3ServiceFindUniqueArgs<ExtArgs>>): Prisma__ProjectS3ServiceClient<$Result.GetResult<Prisma.$ProjectS3ServicePayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one ProjectS3Service that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {ProjectS3ServiceFindUniqueOrThrowArgs} args - Arguments to find a ProjectS3Service
     * @example
     * // Get one ProjectS3Service
     * const projectS3Service = await prisma.projectS3Service.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ProjectS3ServiceFindUniqueOrThrowArgs>(args: SelectSubset<T, ProjectS3ServiceFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ProjectS3ServiceClient<$Result.GetResult<Prisma.$ProjectS3ServicePayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first ProjectS3Service that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectS3ServiceFindFirstArgs} args - Arguments to find a ProjectS3Service
     * @example
     * // Get one ProjectS3Service
     * const projectS3Service = await prisma.projectS3Service.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ProjectS3ServiceFindFirstArgs>(args?: SelectSubset<T, ProjectS3ServiceFindFirstArgs<ExtArgs>>): Prisma__ProjectS3ServiceClient<$Result.GetResult<Prisma.$ProjectS3ServicePayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first ProjectS3Service that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectS3ServiceFindFirstOrThrowArgs} args - Arguments to find a ProjectS3Service
     * @example
     * // Get one ProjectS3Service
     * const projectS3Service = await prisma.projectS3Service.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ProjectS3ServiceFindFirstOrThrowArgs>(args?: SelectSubset<T, ProjectS3ServiceFindFirstOrThrowArgs<ExtArgs>>): Prisma__ProjectS3ServiceClient<$Result.GetResult<Prisma.$ProjectS3ServicePayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more ProjectS3Services that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectS3ServiceFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ProjectS3Services
     * const projectS3Services = await prisma.projectS3Service.findMany()
     * 
     * // Get first 10 ProjectS3Services
     * const projectS3Services = await prisma.projectS3Service.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const projectS3ServiceWithIdOnly = await prisma.projectS3Service.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ProjectS3ServiceFindManyArgs>(args?: SelectSubset<T, ProjectS3ServiceFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProjectS3ServicePayload<ExtArgs>, T, "findMany">>

    /**
     * Create a ProjectS3Service.
     * @param {ProjectS3ServiceCreateArgs} args - Arguments to create a ProjectS3Service.
     * @example
     * // Create one ProjectS3Service
     * const ProjectS3Service = await prisma.projectS3Service.create({
     *   data: {
     *     // ... data to create a ProjectS3Service
     *   }
     * })
     * 
     */
    create<T extends ProjectS3ServiceCreateArgs>(args: SelectSubset<T, ProjectS3ServiceCreateArgs<ExtArgs>>): Prisma__ProjectS3ServiceClient<$Result.GetResult<Prisma.$ProjectS3ServicePayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many ProjectS3Services.
     * @param {ProjectS3ServiceCreateManyArgs} args - Arguments to create many ProjectS3Services.
     * @example
     * // Create many ProjectS3Services
     * const projectS3Service = await prisma.projectS3Service.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ProjectS3ServiceCreateManyArgs>(args?: SelectSubset<T, ProjectS3ServiceCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many ProjectS3Services and returns the data saved in the database.
     * @param {ProjectS3ServiceCreateManyAndReturnArgs} args - Arguments to create many ProjectS3Services.
     * @example
     * // Create many ProjectS3Services
     * const projectS3Service = await prisma.projectS3Service.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many ProjectS3Services and only return the `id`
     * const projectS3ServiceWithIdOnly = await prisma.projectS3Service.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ProjectS3ServiceCreateManyAndReturnArgs>(args?: SelectSubset<T, ProjectS3ServiceCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProjectS3ServicePayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a ProjectS3Service.
     * @param {ProjectS3ServiceDeleteArgs} args - Arguments to delete one ProjectS3Service.
     * @example
     * // Delete one ProjectS3Service
     * const ProjectS3Service = await prisma.projectS3Service.delete({
     *   where: {
     *     // ... filter to delete one ProjectS3Service
     *   }
     * })
     * 
     */
    delete<T extends ProjectS3ServiceDeleteArgs>(args: SelectSubset<T, ProjectS3ServiceDeleteArgs<ExtArgs>>): Prisma__ProjectS3ServiceClient<$Result.GetResult<Prisma.$ProjectS3ServicePayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one ProjectS3Service.
     * @param {ProjectS3ServiceUpdateArgs} args - Arguments to update one ProjectS3Service.
     * @example
     * // Update one ProjectS3Service
     * const projectS3Service = await prisma.projectS3Service.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ProjectS3ServiceUpdateArgs>(args: SelectSubset<T, ProjectS3ServiceUpdateArgs<ExtArgs>>): Prisma__ProjectS3ServiceClient<$Result.GetResult<Prisma.$ProjectS3ServicePayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more ProjectS3Services.
     * @param {ProjectS3ServiceDeleteManyArgs} args - Arguments to filter ProjectS3Services to delete.
     * @example
     * // Delete a few ProjectS3Services
     * const { count } = await prisma.projectS3Service.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ProjectS3ServiceDeleteManyArgs>(args?: SelectSubset<T, ProjectS3ServiceDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ProjectS3Services.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectS3ServiceUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ProjectS3Services
     * const projectS3Service = await prisma.projectS3Service.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ProjectS3ServiceUpdateManyArgs>(args: SelectSubset<T, ProjectS3ServiceUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one ProjectS3Service.
     * @param {ProjectS3ServiceUpsertArgs} args - Arguments to update or create a ProjectS3Service.
     * @example
     * // Update or create a ProjectS3Service
     * const projectS3Service = await prisma.projectS3Service.upsert({
     *   create: {
     *     // ... data to create a ProjectS3Service
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ProjectS3Service we want to update
     *   }
     * })
     */
    upsert<T extends ProjectS3ServiceUpsertArgs>(args: SelectSubset<T, ProjectS3ServiceUpsertArgs<ExtArgs>>): Prisma__ProjectS3ServiceClient<$Result.GetResult<Prisma.$ProjectS3ServicePayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of ProjectS3Services.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectS3ServiceCountArgs} args - Arguments to filter ProjectS3Services to count.
     * @example
     * // Count the number of ProjectS3Services
     * const count = await prisma.projectS3Service.count({
     *   where: {
     *     // ... the filter for the ProjectS3Services we want to count
     *   }
     * })
    **/
    count<T extends ProjectS3ServiceCountArgs>(
      args?: Subset<T, ProjectS3ServiceCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ProjectS3ServiceCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ProjectS3Service.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectS3ServiceAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends ProjectS3ServiceAggregateArgs>(args: Subset<T, ProjectS3ServiceAggregateArgs>): Prisma.PrismaPromise<GetProjectS3ServiceAggregateType<T>>

    /**
     * Group by ProjectS3Service.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectS3ServiceGroupByArgs} args - Group by arguments.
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
      T extends ProjectS3ServiceGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ProjectS3ServiceGroupByArgs['orderBy'] }
        : { orderBy?: ProjectS3ServiceGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, ProjectS3ServiceGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetProjectS3ServiceGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ProjectS3Service model
   */
  readonly fields: ProjectS3ServiceFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ProjectS3Service.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ProjectS3ServiceClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    Project<T extends ProjectDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ProjectDefaultArgs<ExtArgs>>): Prisma__ProjectClient<$Result.GetResult<Prisma.$ProjectPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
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
   * Fields of the ProjectS3Service model
   */ 
  interface ProjectS3ServiceFieldRefs {
    readonly id: FieldRef<"ProjectS3Service", 'String'>
    readonly projectId: FieldRef<"ProjectS3Service", 'String'>
    readonly s3BucketPath: FieldRef<"ProjectS3Service", 'String'>
    readonly lastGoodVersion: FieldRef<"ProjectS3Service", 'Int'>
    readonly hasInitialSync: FieldRef<"ProjectS3Service", 'Boolean'>
    readonly createdAt: FieldRef<"ProjectS3Service", 'DateTime'>
    readonly updatedAt: FieldRef<"ProjectS3Service", 'DateTime'>
    readonly latestVersion: FieldRef<"ProjectS3Service", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * ProjectS3Service findUnique
   */
  export type ProjectS3ServiceFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectS3Service
     */
    select?: ProjectS3ServiceSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectS3ServiceInclude<ExtArgs> | null
    /**
     * Filter, which ProjectS3Service to fetch.
     */
    where: ProjectS3ServiceWhereUniqueInput
  }

  /**
   * ProjectS3Service findUniqueOrThrow
   */
  export type ProjectS3ServiceFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectS3Service
     */
    select?: ProjectS3ServiceSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectS3ServiceInclude<ExtArgs> | null
    /**
     * Filter, which ProjectS3Service to fetch.
     */
    where: ProjectS3ServiceWhereUniqueInput
  }

  /**
   * ProjectS3Service findFirst
   */
  export type ProjectS3ServiceFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectS3Service
     */
    select?: ProjectS3ServiceSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectS3ServiceInclude<ExtArgs> | null
    /**
     * Filter, which ProjectS3Service to fetch.
     */
    where?: ProjectS3ServiceWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProjectS3Services to fetch.
     */
    orderBy?: ProjectS3ServiceOrderByWithRelationInput | ProjectS3ServiceOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ProjectS3Services.
     */
    cursor?: ProjectS3ServiceWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProjectS3Services from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProjectS3Services.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ProjectS3Services.
     */
    distinct?: ProjectS3ServiceScalarFieldEnum | ProjectS3ServiceScalarFieldEnum[]
  }

  /**
   * ProjectS3Service findFirstOrThrow
   */
  export type ProjectS3ServiceFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectS3Service
     */
    select?: ProjectS3ServiceSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectS3ServiceInclude<ExtArgs> | null
    /**
     * Filter, which ProjectS3Service to fetch.
     */
    where?: ProjectS3ServiceWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProjectS3Services to fetch.
     */
    orderBy?: ProjectS3ServiceOrderByWithRelationInput | ProjectS3ServiceOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ProjectS3Services.
     */
    cursor?: ProjectS3ServiceWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProjectS3Services from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProjectS3Services.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ProjectS3Services.
     */
    distinct?: ProjectS3ServiceScalarFieldEnum | ProjectS3ServiceScalarFieldEnum[]
  }

  /**
   * ProjectS3Service findMany
   */
  export type ProjectS3ServiceFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectS3Service
     */
    select?: ProjectS3ServiceSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectS3ServiceInclude<ExtArgs> | null
    /**
     * Filter, which ProjectS3Services to fetch.
     */
    where?: ProjectS3ServiceWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProjectS3Services to fetch.
     */
    orderBy?: ProjectS3ServiceOrderByWithRelationInput | ProjectS3ServiceOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ProjectS3Services.
     */
    cursor?: ProjectS3ServiceWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProjectS3Services from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProjectS3Services.
     */
    skip?: number
    distinct?: ProjectS3ServiceScalarFieldEnum | ProjectS3ServiceScalarFieldEnum[]
  }

  /**
   * ProjectS3Service create
   */
  export type ProjectS3ServiceCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectS3Service
     */
    select?: ProjectS3ServiceSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectS3ServiceInclude<ExtArgs> | null
    /**
     * The data needed to create a ProjectS3Service.
     */
    data: XOR<ProjectS3ServiceCreateInput, ProjectS3ServiceUncheckedCreateInput>
  }

  /**
   * ProjectS3Service createMany
   */
  export type ProjectS3ServiceCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ProjectS3Services.
     */
    data: ProjectS3ServiceCreateManyInput | ProjectS3ServiceCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ProjectS3Service createManyAndReturn
   */
  export type ProjectS3ServiceCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectS3Service
     */
    select?: ProjectS3ServiceSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many ProjectS3Services.
     */
    data: ProjectS3ServiceCreateManyInput | ProjectS3ServiceCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectS3ServiceIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * ProjectS3Service update
   */
  export type ProjectS3ServiceUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectS3Service
     */
    select?: ProjectS3ServiceSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectS3ServiceInclude<ExtArgs> | null
    /**
     * The data needed to update a ProjectS3Service.
     */
    data: XOR<ProjectS3ServiceUpdateInput, ProjectS3ServiceUncheckedUpdateInput>
    /**
     * Choose, which ProjectS3Service to update.
     */
    where: ProjectS3ServiceWhereUniqueInput
  }

  /**
   * ProjectS3Service updateMany
   */
  export type ProjectS3ServiceUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ProjectS3Services.
     */
    data: XOR<ProjectS3ServiceUpdateManyMutationInput, ProjectS3ServiceUncheckedUpdateManyInput>
    /**
     * Filter which ProjectS3Services to update
     */
    where?: ProjectS3ServiceWhereInput
  }

  /**
   * ProjectS3Service upsert
   */
  export type ProjectS3ServiceUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectS3Service
     */
    select?: ProjectS3ServiceSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectS3ServiceInclude<ExtArgs> | null
    /**
     * The filter to search for the ProjectS3Service to update in case it exists.
     */
    where: ProjectS3ServiceWhereUniqueInput
    /**
     * In case the ProjectS3Service found by the `where` argument doesn't exist, create a new ProjectS3Service with this data.
     */
    create: XOR<ProjectS3ServiceCreateInput, ProjectS3ServiceUncheckedCreateInput>
    /**
     * In case the ProjectS3Service was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ProjectS3ServiceUpdateInput, ProjectS3ServiceUncheckedUpdateInput>
  }

  /**
   * ProjectS3Service delete
   */
  export type ProjectS3ServiceDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectS3Service
     */
    select?: ProjectS3ServiceSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectS3ServiceInclude<ExtArgs> | null
    /**
     * Filter which ProjectS3Service to delete.
     */
    where: ProjectS3ServiceWhereUniqueInput
  }

  /**
   * ProjectS3Service deleteMany
   */
  export type ProjectS3ServiceDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ProjectS3Services to delete
     */
    where?: ProjectS3ServiceWhereInput
  }

  /**
   * ProjectS3Service without action
   */
  export type ProjectS3ServiceDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectS3Service
     */
    select?: ProjectS3ServiceSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectS3ServiceInclude<ExtArgs> | null
  }


  /**
   * Model ProjectSandbox
   */

  export type AggregateProjectSandbox = {
    _count: ProjectSandboxCountAggregateOutputType | null
    _min: ProjectSandboxMinAggregateOutputType | null
    _max: ProjectSandboxMaxAggregateOutputType | null
  }

  export type ProjectSandboxMinAggregateOutputType = {
    id: string | null
    projectId: string | null
    sandboxId: string | null
    sandboxStatus: $Enums.SandboxStatus | null
    sandboxCreatedAt: Date | null
    sandboxExpiresAt: Date | null
    sandboxTemplateId: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ProjectSandboxMaxAggregateOutputType = {
    id: string | null
    projectId: string | null
    sandboxId: string | null
    sandboxStatus: $Enums.SandboxStatus | null
    sandboxCreatedAt: Date | null
    sandboxExpiresAt: Date | null
    sandboxTemplateId: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ProjectSandboxCountAggregateOutputType = {
    id: number
    projectId: number
    sandboxId: number
    sandboxStatus: number
    sandboxCreatedAt: number
    sandboxExpiresAt: number
    sandboxTemplateId: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type ProjectSandboxMinAggregateInputType = {
    id?: true
    projectId?: true
    sandboxId?: true
    sandboxStatus?: true
    sandboxCreatedAt?: true
    sandboxExpiresAt?: true
    sandboxTemplateId?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ProjectSandboxMaxAggregateInputType = {
    id?: true
    projectId?: true
    sandboxId?: true
    sandboxStatus?: true
    sandboxCreatedAt?: true
    sandboxExpiresAt?: true
    sandboxTemplateId?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ProjectSandboxCountAggregateInputType = {
    id?: true
    projectId?: true
    sandboxId?: true
    sandboxStatus?: true
    sandboxCreatedAt?: true
    sandboxExpiresAt?: true
    sandboxTemplateId?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type ProjectSandboxAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ProjectSandbox to aggregate.
     */
    where?: ProjectSandboxWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProjectSandboxes to fetch.
     */
    orderBy?: ProjectSandboxOrderByWithRelationInput | ProjectSandboxOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ProjectSandboxWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProjectSandboxes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProjectSandboxes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ProjectSandboxes
    **/
    _count?: true | ProjectSandboxCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ProjectSandboxMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ProjectSandboxMaxAggregateInputType
  }

  export type GetProjectSandboxAggregateType<T extends ProjectSandboxAggregateArgs> = {
        [P in keyof T & keyof AggregateProjectSandbox]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateProjectSandbox[P]>
      : GetScalarType<T[P], AggregateProjectSandbox[P]>
  }




  export type ProjectSandboxGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ProjectSandboxWhereInput
    orderBy?: ProjectSandboxOrderByWithAggregationInput | ProjectSandboxOrderByWithAggregationInput[]
    by: ProjectSandboxScalarFieldEnum[] | ProjectSandboxScalarFieldEnum
    having?: ProjectSandboxScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ProjectSandboxCountAggregateInputType | true
    _min?: ProjectSandboxMinAggregateInputType
    _max?: ProjectSandboxMaxAggregateInputType
  }

  export type ProjectSandboxGroupByOutputType = {
    id: string
    projectId: string
    sandboxId: string
    sandboxStatus: $Enums.SandboxStatus
    sandboxCreatedAt: Date | null
    sandboxExpiresAt: Date | null
    sandboxTemplateId: string
    createdAt: Date
    updatedAt: Date
    _count: ProjectSandboxCountAggregateOutputType | null
    _min: ProjectSandboxMinAggregateOutputType | null
    _max: ProjectSandboxMaxAggregateOutputType | null
  }

  type GetProjectSandboxGroupByPayload<T extends ProjectSandboxGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ProjectSandboxGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ProjectSandboxGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ProjectSandboxGroupByOutputType[P]>
            : GetScalarType<T[P], ProjectSandboxGroupByOutputType[P]>
        }
      >
    >


  export type ProjectSandboxSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    projectId?: boolean
    sandboxId?: boolean
    sandboxStatus?: boolean
    sandboxCreatedAt?: boolean
    sandboxExpiresAt?: boolean
    sandboxTemplateId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    Project?: boolean | ProjectDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["projectSandbox"]>

  export type ProjectSandboxSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    projectId?: boolean
    sandboxId?: boolean
    sandboxStatus?: boolean
    sandboxCreatedAt?: boolean
    sandboxExpiresAt?: boolean
    sandboxTemplateId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    Project?: boolean | ProjectDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["projectSandbox"]>

  export type ProjectSandboxSelectScalar = {
    id?: boolean
    projectId?: boolean
    sandboxId?: boolean
    sandboxStatus?: boolean
    sandboxCreatedAt?: boolean
    sandboxExpiresAt?: boolean
    sandboxTemplateId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type ProjectSandboxInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    Project?: boolean | ProjectDefaultArgs<ExtArgs>
  }
  export type ProjectSandboxIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    Project?: boolean | ProjectDefaultArgs<ExtArgs>
  }

  export type $ProjectSandboxPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ProjectSandbox"
    objects: {
      Project: Prisma.$ProjectPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      projectId: string
      sandboxId: string
      sandboxStatus: $Enums.SandboxStatus
      sandboxCreatedAt: Date | null
      sandboxExpiresAt: Date | null
      sandboxTemplateId: string
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["projectSandbox"]>
    composites: {}
  }

  type ProjectSandboxGetPayload<S extends boolean | null | undefined | ProjectSandboxDefaultArgs> = $Result.GetResult<Prisma.$ProjectSandboxPayload, S>

  type ProjectSandboxCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<ProjectSandboxFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: ProjectSandboxCountAggregateInputType | true
    }

  export interface ProjectSandboxDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ProjectSandbox'], meta: { name: 'ProjectSandbox' } }
    /**
     * Find zero or one ProjectSandbox that matches the filter.
     * @param {ProjectSandboxFindUniqueArgs} args - Arguments to find a ProjectSandbox
     * @example
     * // Get one ProjectSandbox
     * const projectSandbox = await prisma.projectSandbox.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ProjectSandboxFindUniqueArgs>(args: SelectSubset<T, ProjectSandboxFindUniqueArgs<ExtArgs>>): Prisma__ProjectSandboxClient<$Result.GetResult<Prisma.$ProjectSandboxPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one ProjectSandbox that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {ProjectSandboxFindUniqueOrThrowArgs} args - Arguments to find a ProjectSandbox
     * @example
     * // Get one ProjectSandbox
     * const projectSandbox = await prisma.projectSandbox.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ProjectSandboxFindUniqueOrThrowArgs>(args: SelectSubset<T, ProjectSandboxFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ProjectSandboxClient<$Result.GetResult<Prisma.$ProjectSandboxPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first ProjectSandbox that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectSandboxFindFirstArgs} args - Arguments to find a ProjectSandbox
     * @example
     * // Get one ProjectSandbox
     * const projectSandbox = await prisma.projectSandbox.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ProjectSandboxFindFirstArgs>(args?: SelectSubset<T, ProjectSandboxFindFirstArgs<ExtArgs>>): Prisma__ProjectSandboxClient<$Result.GetResult<Prisma.$ProjectSandboxPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first ProjectSandbox that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectSandboxFindFirstOrThrowArgs} args - Arguments to find a ProjectSandbox
     * @example
     * // Get one ProjectSandbox
     * const projectSandbox = await prisma.projectSandbox.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ProjectSandboxFindFirstOrThrowArgs>(args?: SelectSubset<T, ProjectSandboxFindFirstOrThrowArgs<ExtArgs>>): Prisma__ProjectSandboxClient<$Result.GetResult<Prisma.$ProjectSandboxPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more ProjectSandboxes that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectSandboxFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ProjectSandboxes
     * const projectSandboxes = await prisma.projectSandbox.findMany()
     * 
     * // Get first 10 ProjectSandboxes
     * const projectSandboxes = await prisma.projectSandbox.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const projectSandboxWithIdOnly = await prisma.projectSandbox.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ProjectSandboxFindManyArgs>(args?: SelectSubset<T, ProjectSandboxFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProjectSandboxPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a ProjectSandbox.
     * @param {ProjectSandboxCreateArgs} args - Arguments to create a ProjectSandbox.
     * @example
     * // Create one ProjectSandbox
     * const ProjectSandbox = await prisma.projectSandbox.create({
     *   data: {
     *     // ... data to create a ProjectSandbox
     *   }
     * })
     * 
     */
    create<T extends ProjectSandboxCreateArgs>(args: SelectSubset<T, ProjectSandboxCreateArgs<ExtArgs>>): Prisma__ProjectSandboxClient<$Result.GetResult<Prisma.$ProjectSandboxPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many ProjectSandboxes.
     * @param {ProjectSandboxCreateManyArgs} args - Arguments to create many ProjectSandboxes.
     * @example
     * // Create many ProjectSandboxes
     * const projectSandbox = await prisma.projectSandbox.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ProjectSandboxCreateManyArgs>(args?: SelectSubset<T, ProjectSandboxCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many ProjectSandboxes and returns the data saved in the database.
     * @param {ProjectSandboxCreateManyAndReturnArgs} args - Arguments to create many ProjectSandboxes.
     * @example
     * // Create many ProjectSandboxes
     * const projectSandbox = await prisma.projectSandbox.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many ProjectSandboxes and only return the `id`
     * const projectSandboxWithIdOnly = await prisma.projectSandbox.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ProjectSandboxCreateManyAndReturnArgs>(args?: SelectSubset<T, ProjectSandboxCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProjectSandboxPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a ProjectSandbox.
     * @param {ProjectSandboxDeleteArgs} args - Arguments to delete one ProjectSandbox.
     * @example
     * // Delete one ProjectSandbox
     * const ProjectSandbox = await prisma.projectSandbox.delete({
     *   where: {
     *     // ... filter to delete one ProjectSandbox
     *   }
     * })
     * 
     */
    delete<T extends ProjectSandboxDeleteArgs>(args: SelectSubset<T, ProjectSandboxDeleteArgs<ExtArgs>>): Prisma__ProjectSandboxClient<$Result.GetResult<Prisma.$ProjectSandboxPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one ProjectSandbox.
     * @param {ProjectSandboxUpdateArgs} args - Arguments to update one ProjectSandbox.
     * @example
     * // Update one ProjectSandbox
     * const projectSandbox = await prisma.projectSandbox.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ProjectSandboxUpdateArgs>(args: SelectSubset<T, ProjectSandboxUpdateArgs<ExtArgs>>): Prisma__ProjectSandboxClient<$Result.GetResult<Prisma.$ProjectSandboxPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more ProjectSandboxes.
     * @param {ProjectSandboxDeleteManyArgs} args - Arguments to filter ProjectSandboxes to delete.
     * @example
     * // Delete a few ProjectSandboxes
     * const { count } = await prisma.projectSandbox.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ProjectSandboxDeleteManyArgs>(args?: SelectSubset<T, ProjectSandboxDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ProjectSandboxes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectSandboxUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ProjectSandboxes
     * const projectSandbox = await prisma.projectSandbox.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ProjectSandboxUpdateManyArgs>(args: SelectSubset<T, ProjectSandboxUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one ProjectSandbox.
     * @param {ProjectSandboxUpsertArgs} args - Arguments to update or create a ProjectSandbox.
     * @example
     * // Update or create a ProjectSandbox
     * const projectSandbox = await prisma.projectSandbox.upsert({
     *   create: {
     *     // ... data to create a ProjectSandbox
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ProjectSandbox we want to update
     *   }
     * })
     */
    upsert<T extends ProjectSandboxUpsertArgs>(args: SelectSubset<T, ProjectSandboxUpsertArgs<ExtArgs>>): Prisma__ProjectSandboxClient<$Result.GetResult<Prisma.$ProjectSandboxPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of ProjectSandboxes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectSandboxCountArgs} args - Arguments to filter ProjectSandboxes to count.
     * @example
     * // Count the number of ProjectSandboxes
     * const count = await prisma.projectSandbox.count({
     *   where: {
     *     // ... the filter for the ProjectSandboxes we want to count
     *   }
     * })
    **/
    count<T extends ProjectSandboxCountArgs>(
      args?: Subset<T, ProjectSandboxCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ProjectSandboxCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ProjectSandbox.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectSandboxAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends ProjectSandboxAggregateArgs>(args: Subset<T, ProjectSandboxAggregateArgs>): Prisma.PrismaPromise<GetProjectSandboxAggregateType<T>>

    /**
     * Group by ProjectSandbox.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectSandboxGroupByArgs} args - Group by arguments.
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
      T extends ProjectSandboxGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ProjectSandboxGroupByArgs['orderBy'] }
        : { orderBy?: ProjectSandboxGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, ProjectSandboxGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetProjectSandboxGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ProjectSandbox model
   */
  readonly fields: ProjectSandboxFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ProjectSandbox.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ProjectSandboxClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    Project<T extends ProjectDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ProjectDefaultArgs<ExtArgs>>): Prisma__ProjectClient<$Result.GetResult<Prisma.$ProjectPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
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
   * Fields of the ProjectSandbox model
   */ 
  interface ProjectSandboxFieldRefs {
    readonly id: FieldRef<"ProjectSandbox", 'String'>
    readonly projectId: FieldRef<"ProjectSandbox", 'String'>
    readonly sandboxId: FieldRef<"ProjectSandbox", 'String'>
    readonly sandboxStatus: FieldRef<"ProjectSandbox", 'SandboxStatus'>
    readonly sandboxCreatedAt: FieldRef<"ProjectSandbox", 'DateTime'>
    readonly sandboxExpiresAt: FieldRef<"ProjectSandbox", 'DateTime'>
    readonly sandboxTemplateId: FieldRef<"ProjectSandbox", 'String'>
    readonly createdAt: FieldRef<"ProjectSandbox", 'DateTime'>
    readonly updatedAt: FieldRef<"ProjectSandbox", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * ProjectSandbox findUnique
   */
  export type ProjectSandboxFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectSandbox
     */
    select?: ProjectSandboxSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectSandboxInclude<ExtArgs> | null
    /**
     * Filter, which ProjectSandbox to fetch.
     */
    where: ProjectSandboxWhereUniqueInput
  }

  /**
   * ProjectSandbox findUniqueOrThrow
   */
  export type ProjectSandboxFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectSandbox
     */
    select?: ProjectSandboxSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectSandboxInclude<ExtArgs> | null
    /**
     * Filter, which ProjectSandbox to fetch.
     */
    where: ProjectSandboxWhereUniqueInput
  }

  /**
   * ProjectSandbox findFirst
   */
  export type ProjectSandboxFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectSandbox
     */
    select?: ProjectSandboxSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectSandboxInclude<ExtArgs> | null
    /**
     * Filter, which ProjectSandbox to fetch.
     */
    where?: ProjectSandboxWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProjectSandboxes to fetch.
     */
    orderBy?: ProjectSandboxOrderByWithRelationInput | ProjectSandboxOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ProjectSandboxes.
     */
    cursor?: ProjectSandboxWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProjectSandboxes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProjectSandboxes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ProjectSandboxes.
     */
    distinct?: ProjectSandboxScalarFieldEnum | ProjectSandboxScalarFieldEnum[]
  }

  /**
   * ProjectSandbox findFirstOrThrow
   */
  export type ProjectSandboxFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectSandbox
     */
    select?: ProjectSandboxSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectSandboxInclude<ExtArgs> | null
    /**
     * Filter, which ProjectSandbox to fetch.
     */
    where?: ProjectSandboxWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProjectSandboxes to fetch.
     */
    orderBy?: ProjectSandboxOrderByWithRelationInput | ProjectSandboxOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ProjectSandboxes.
     */
    cursor?: ProjectSandboxWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProjectSandboxes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProjectSandboxes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ProjectSandboxes.
     */
    distinct?: ProjectSandboxScalarFieldEnum | ProjectSandboxScalarFieldEnum[]
  }

  /**
   * ProjectSandbox findMany
   */
  export type ProjectSandboxFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectSandbox
     */
    select?: ProjectSandboxSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectSandboxInclude<ExtArgs> | null
    /**
     * Filter, which ProjectSandboxes to fetch.
     */
    where?: ProjectSandboxWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProjectSandboxes to fetch.
     */
    orderBy?: ProjectSandboxOrderByWithRelationInput | ProjectSandboxOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ProjectSandboxes.
     */
    cursor?: ProjectSandboxWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProjectSandboxes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProjectSandboxes.
     */
    skip?: number
    distinct?: ProjectSandboxScalarFieldEnum | ProjectSandboxScalarFieldEnum[]
  }

  /**
   * ProjectSandbox create
   */
  export type ProjectSandboxCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectSandbox
     */
    select?: ProjectSandboxSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectSandboxInclude<ExtArgs> | null
    /**
     * The data needed to create a ProjectSandbox.
     */
    data: XOR<ProjectSandboxCreateInput, ProjectSandboxUncheckedCreateInput>
  }

  /**
   * ProjectSandbox createMany
   */
  export type ProjectSandboxCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ProjectSandboxes.
     */
    data: ProjectSandboxCreateManyInput | ProjectSandboxCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ProjectSandbox createManyAndReturn
   */
  export type ProjectSandboxCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectSandbox
     */
    select?: ProjectSandboxSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many ProjectSandboxes.
     */
    data: ProjectSandboxCreateManyInput | ProjectSandboxCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectSandboxIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * ProjectSandbox update
   */
  export type ProjectSandboxUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectSandbox
     */
    select?: ProjectSandboxSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectSandboxInclude<ExtArgs> | null
    /**
     * The data needed to update a ProjectSandbox.
     */
    data: XOR<ProjectSandboxUpdateInput, ProjectSandboxUncheckedUpdateInput>
    /**
     * Choose, which ProjectSandbox to update.
     */
    where: ProjectSandboxWhereUniqueInput
  }

  /**
   * ProjectSandbox updateMany
   */
  export type ProjectSandboxUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ProjectSandboxes.
     */
    data: XOR<ProjectSandboxUpdateManyMutationInput, ProjectSandboxUncheckedUpdateManyInput>
    /**
     * Filter which ProjectSandboxes to update
     */
    where?: ProjectSandboxWhereInput
  }

  /**
   * ProjectSandbox upsert
   */
  export type ProjectSandboxUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectSandbox
     */
    select?: ProjectSandboxSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectSandboxInclude<ExtArgs> | null
    /**
     * The filter to search for the ProjectSandbox to update in case it exists.
     */
    where: ProjectSandboxWhereUniqueInput
    /**
     * In case the ProjectSandbox found by the `where` argument doesn't exist, create a new ProjectSandbox with this data.
     */
    create: XOR<ProjectSandboxCreateInput, ProjectSandboxUncheckedCreateInput>
    /**
     * In case the ProjectSandbox was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ProjectSandboxUpdateInput, ProjectSandboxUncheckedUpdateInput>
  }

  /**
   * ProjectSandbox delete
   */
  export type ProjectSandboxDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectSandbox
     */
    select?: ProjectSandboxSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectSandboxInclude<ExtArgs> | null
    /**
     * Filter which ProjectSandbox to delete.
     */
    where: ProjectSandboxWhereUniqueInput
  }

  /**
   * ProjectSandbox deleteMany
   */
  export type ProjectSandboxDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ProjectSandboxes to delete
     */
    where?: ProjectSandboxWhereInput
  }

  /**
   * ProjectSandbox without action
   */
  export type ProjectSandboxDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectSandbox
     */
    select?: ProjectSandboxSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectSandboxInclude<ExtArgs> | null
  }


  /**
   * Model checkpoint_blobs
   */

  export type AggregateCheckpoint_blobs = {
    _count: Checkpoint_blobsCountAggregateOutputType | null
    _min: Checkpoint_blobsMinAggregateOutputType | null
    _max: Checkpoint_blobsMaxAggregateOutputType | null
  }

  export type Checkpoint_blobsMinAggregateOutputType = {
    thread_id: string | null
    checkpoint_ns: string | null
    channel: string | null
    version: string | null
    type: string | null
    blob: Buffer | null
  }

  export type Checkpoint_blobsMaxAggregateOutputType = {
    thread_id: string | null
    checkpoint_ns: string | null
    channel: string | null
    version: string | null
    type: string | null
    blob: Buffer | null
  }

  export type Checkpoint_blobsCountAggregateOutputType = {
    thread_id: number
    checkpoint_ns: number
    channel: number
    version: number
    type: number
    blob: number
    _all: number
  }


  export type Checkpoint_blobsMinAggregateInputType = {
    thread_id?: true
    checkpoint_ns?: true
    channel?: true
    version?: true
    type?: true
    blob?: true
  }

  export type Checkpoint_blobsMaxAggregateInputType = {
    thread_id?: true
    checkpoint_ns?: true
    channel?: true
    version?: true
    type?: true
    blob?: true
  }

  export type Checkpoint_blobsCountAggregateInputType = {
    thread_id?: true
    checkpoint_ns?: true
    channel?: true
    version?: true
    type?: true
    blob?: true
    _all?: true
  }

  export type Checkpoint_blobsAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which checkpoint_blobs to aggregate.
     */
    where?: checkpoint_blobsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of checkpoint_blobs to fetch.
     */
    orderBy?: checkpoint_blobsOrderByWithRelationInput | checkpoint_blobsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: checkpoint_blobsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` checkpoint_blobs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` checkpoint_blobs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned checkpoint_blobs
    **/
    _count?: true | Checkpoint_blobsCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: Checkpoint_blobsMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: Checkpoint_blobsMaxAggregateInputType
  }

  export type GetCheckpoint_blobsAggregateType<T extends Checkpoint_blobsAggregateArgs> = {
        [P in keyof T & keyof AggregateCheckpoint_blobs]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateCheckpoint_blobs[P]>
      : GetScalarType<T[P], AggregateCheckpoint_blobs[P]>
  }




  export type checkpoint_blobsGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: checkpoint_blobsWhereInput
    orderBy?: checkpoint_blobsOrderByWithAggregationInput | checkpoint_blobsOrderByWithAggregationInput[]
    by: Checkpoint_blobsScalarFieldEnum[] | Checkpoint_blobsScalarFieldEnum
    having?: checkpoint_blobsScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: Checkpoint_blobsCountAggregateInputType | true
    _min?: Checkpoint_blobsMinAggregateInputType
    _max?: Checkpoint_blobsMaxAggregateInputType
  }

  export type Checkpoint_blobsGroupByOutputType = {
    thread_id: string
    checkpoint_ns: string
    channel: string
    version: string
    type: string
    blob: Buffer | null
    _count: Checkpoint_blobsCountAggregateOutputType | null
    _min: Checkpoint_blobsMinAggregateOutputType | null
    _max: Checkpoint_blobsMaxAggregateOutputType | null
  }

  type GetCheckpoint_blobsGroupByPayload<T extends checkpoint_blobsGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<Checkpoint_blobsGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof Checkpoint_blobsGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], Checkpoint_blobsGroupByOutputType[P]>
            : GetScalarType<T[P], Checkpoint_blobsGroupByOutputType[P]>
        }
      >
    >


  export type checkpoint_blobsSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    thread_id?: boolean
    checkpoint_ns?: boolean
    channel?: boolean
    version?: boolean
    type?: boolean
    blob?: boolean
  }, ExtArgs["result"]["checkpoint_blobs"]>

  export type checkpoint_blobsSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    thread_id?: boolean
    checkpoint_ns?: boolean
    channel?: boolean
    version?: boolean
    type?: boolean
    blob?: boolean
  }, ExtArgs["result"]["checkpoint_blobs"]>

  export type checkpoint_blobsSelectScalar = {
    thread_id?: boolean
    checkpoint_ns?: boolean
    channel?: boolean
    version?: boolean
    type?: boolean
    blob?: boolean
  }


  export type $checkpoint_blobsPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "checkpoint_blobs"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      thread_id: string
      checkpoint_ns: string
      channel: string
      version: string
      type: string
      blob: Buffer | null
    }, ExtArgs["result"]["checkpoint_blobs"]>
    composites: {}
  }

  type checkpoint_blobsGetPayload<S extends boolean | null | undefined | checkpoint_blobsDefaultArgs> = $Result.GetResult<Prisma.$checkpoint_blobsPayload, S>

  type checkpoint_blobsCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<checkpoint_blobsFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: Checkpoint_blobsCountAggregateInputType | true
    }

  export interface checkpoint_blobsDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['checkpoint_blobs'], meta: { name: 'checkpoint_blobs' } }
    /**
     * Find zero or one Checkpoint_blobs that matches the filter.
     * @param {checkpoint_blobsFindUniqueArgs} args - Arguments to find a Checkpoint_blobs
     * @example
     * // Get one Checkpoint_blobs
     * const checkpoint_blobs = await prisma.checkpoint_blobs.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends checkpoint_blobsFindUniqueArgs>(args: SelectSubset<T, checkpoint_blobsFindUniqueArgs<ExtArgs>>): Prisma__checkpoint_blobsClient<$Result.GetResult<Prisma.$checkpoint_blobsPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one Checkpoint_blobs that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {checkpoint_blobsFindUniqueOrThrowArgs} args - Arguments to find a Checkpoint_blobs
     * @example
     * // Get one Checkpoint_blobs
     * const checkpoint_blobs = await prisma.checkpoint_blobs.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends checkpoint_blobsFindUniqueOrThrowArgs>(args: SelectSubset<T, checkpoint_blobsFindUniqueOrThrowArgs<ExtArgs>>): Prisma__checkpoint_blobsClient<$Result.GetResult<Prisma.$checkpoint_blobsPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first Checkpoint_blobs that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {checkpoint_blobsFindFirstArgs} args - Arguments to find a Checkpoint_blobs
     * @example
     * // Get one Checkpoint_blobs
     * const checkpoint_blobs = await prisma.checkpoint_blobs.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends checkpoint_blobsFindFirstArgs>(args?: SelectSubset<T, checkpoint_blobsFindFirstArgs<ExtArgs>>): Prisma__checkpoint_blobsClient<$Result.GetResult<Prisma.$checkpoint_blobsPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first Checkpoint_blobs that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {checkpoint_blobsFindFirstOrThrowArgs} args - Arguments to find a Checkpoint_blobs
     * @example
     * // Get one Checkpoint_blobs
     * const checkpoint_blobs = await prisma.checkpoint_blobs.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends checkpoint_blobsFindFirstOrThrowArgs>(args?: SelectSubset<T, checkpoint_blobsFindFirstOrThrowArgs<ExtArgs>>): Prisma__checkpoint_blobsClient<$Result.GetResult<Prisma.$checkpoint_blobsPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more Checkpoint_blobs that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {checkpoint_blobsFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Checkpoint_blobs
     * const checkpoint_blobs = await prisma.checkpoint_blobs.findMany()
     * 
     * // Get first 10 Checkpoint_blobs
     * const checkpoint_blobs = await prisma.checkpoint_blobs.findMany({ take: 10 })
     * 
     * // Only select the `thread_id`
     * const checkpoint_blobsWithThread_idOnly = await prisma.checkpoint_blobs.findMany({ select: { thread_id: true } })
     * 
     */
    findMany<T extends checkpoint_blobsFindManyArgs>(args?: SelectSubset<T, checkpoint_blobsFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$checkpoint_blobsPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a Checkpoint_blobs.
     * @param {checkpoint_blobsCreateArgs} args - Arguments to create a Checkpoint_blobs.
     * @example
     * // Create one Checkpoint_blobs
     * const Checkpoint_blobs = await prisma.checkpoint_blobs.create({
     *   data: {
     *     // ... data to create a Checkpoint_blobs
     *   }
     * })
     * 
     */
    create<T extends checkpoint_blobsCreateArgs>(args: SelectSubset<T, checkpoint_blobsCreateArgs<ExtArgs>>): Prisma__checkpoint_blobsClient<$Result.GetResult<Prisma.$checkpoint_blobsPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many Checkpoint_blobs.
     * @param {checkpoint_blobsCreateManyArgs} args - Arguments to create many Checkpoint_blobs.
     * @example
     * // Create many Checkpoint_blobs
     * const checkpoint_blobs = await prisma.checkpoint_blobs.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends checkpoint_blobsCreateManyArgs>(args?: SelectSubset<T, checkpoint_blobsCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Checkpoint_blobs and returns the data saved in the database.
     * @param {checkpoint_blobsCreateManyAndReturnArgs} args - Arguments to create many Checkpoint_blobs.
     * @example
     * // Create many Checkpoint_blobs
     * const checkpoint_blobs = await prisma.checkpoint_blobs.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Checkpoint_blobs and only return the `thread_id`
     * const checkpoint_blobsWithThread_idOnly = await prisma.checkpoint_blobs.createManyAndReturn({ 
     *   select: { thread_id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends checkpoint_blobsCreateManyAndReturnArgs>(args?: SelectSubset<T, checkpoint_blobsCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$checkpoint_blobsPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a Checkpoint_blobs.
     * @param {checkpoint_blobsDeleteArgs} args - Arguments to delete one Checkpoint_blobs.
     * @example
     * // Delete one Checkpoint_blobs
     * const Checkpoint_blobs = await prisma.checkpoint_blobs.delete({
     *   where: {
     *     // ... filter to delete one Checkpoint_blobs
     *   }
     * })
     * 
     */
    delete<T extends checkpoint_blobsDeleteArgs>(args: SelectSubset<T, checkpoint_blobsDeleteArgs<ExtArgs>>): Prisma__checkpoint_blobsClient<$Result.GetResult<Prisma.$checkpoint_blobsPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one Checkpoint_blobs.
     * @param {checkpoint_blobsUpdateArgs} args - Arguments to update one Checkpoint_blobs.
     * @example
     * // Update one Checkpoint_blobs
     * const checkpoint_blobs = await prisma.checkpoint_blobs.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends checkpoint_blobsUpdateArgs>(args: SelectSubset<T, checkpoint_blobsUpdateArgs<ExtArgs>>): Prisma__checkpoint_blobsClient<$Result.GetResult<Prisma.$checkpoint_blobsPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more Checkpoint_blobs.
     * @param {checkpoint_blobsDeleteManyArgs} args - Arguments to filter Checkpoint_blobs to delete.
     * @example
     * // Delete a few Checkpoint_blobs
     * const { count } = await prisma.checkpoint_blobs.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends checkpoint_blobsDeleteManyArgs>(args?: SelectSubset<T, checkpoint_blobsDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Checkpoint_blobs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {checkpoint_blobsUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Checkpoint_blobs
     * const checkpoint_blobs = await prisma.checkpoint_blobs.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends checkpoint_blobsUpdateManyArgs>(args: SelectSubset<T, checkpoint_blobsUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Checkpoint_blobs.
     * @param {checkpoint_blobsUpsertArgs} args - Arguments to update or create a Checkpoint_blobs.
     * @example
     * // Update or create a Checkpoint_blobs
     * const checkpoint_blobs = await prisma.checkpoint_blobs.upsert({
     *   create: {
     *     // ... data to create a Checkpoint_blobs
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Checkpoint_blobs we want to update
     *   }
     * })
     */
    upsert<T extends checkpoint_blobsUpsertArgs>(args: SelectSubset<T, checkpoint_blobsUpsertArgs<ExtArgs>>): Prisma__checkpoint_blobsClient<$Result.GetResult<Prisma.$checkpoint_blobsPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of Checkpoint_blobs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {checkpoint_blobsCountArgs} args - Arguments to filter Checkpoint_blobs to count.
     * @example
     * // Count the number of Checkpoint_blobs
     * const count = await prisma.checkpoint_blobs.count({
     *   where: {
     *     // ... the filter for the Checkpoint_blobs we want to count
     *   }
     * })
    **/
    count<T extends checkpoint_blobsCountArgs>(
      args?: Subset<T, checkpoint_blobsCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], Checkpoint_blobsCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Checkpoint_blobs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Checkpoint_blobsAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends Checkpoint_blobsAggregateArgs>(args: Subset<T, Checkpoint_blobsAggregateArgs>): Prisma.PrismaPromise<GetCheckpoint_blobsAggregateType<T>>

    /**
     * Group by Checkpoint_blobs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {checkpoint_blobsGroupByArgs} args - Group by arguments.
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
      T extends checkpoint_blobsGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: checkpoint_blobsGroupByArgs['orderBy'] }
        : { orderBy?: checkpoint_blobsGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, checkpoint_blobsGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCheckpoint_blobsGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the checkpoint_blobs model
   */
  readonly fields: checkpoint_blobsFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for checkpoint_blobs.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__checkpoint_blobsClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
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
   * Fields of the checkpoint_blobs model
   */ 
  interface checkpoint_blobsFieldRefs {
    readonly thread_id: FieldRef<"checkpoint_blobs", 'String'>
    readonly checkpoint_ns: FieldRef<"checkpoint_blobs", 'String'>
    readonly channel: FieldRef<"checkpoint_blobs", 'String'>
    readonly version: FieldRef<"checkpoint_blobs", 'String'>
    readonly type: FieldRef<"checkpoint_blobs", 'String'>
    readonly blob: FieldRef<"checkpoint_blobs", 'Bytes'>
  }
    

  // Custom InputTypes
  /**
   * checkpoint_blobs findUnique
   */
  export type checkpoint_blobsFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the checkpoint_blobs
     */
    select?: checkpoint_blobsSelect<ExtArgs> | null
    /**
     * Filter, which checkpoint_blobs to fetch.
     */
    where: checkpoint_blobsWhereUniqueInput
  }

  /**
   * checkpoint_blobs findUniqueOrThrow
   */
  export type checkpoint_blobsFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the checkpoint_blobs
     */
    select?: checkpoint_blobsSelect<ExtArgs> | null
    /**
     * Filter, which checkpoint_blobs to fetch.
     */
    where: checkpoint_blobsWhereUniqueInput
  }

  /**
   * checkpoint_blobs findFirst
   */
  export type checkpoint_blobsFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the checkpoint_blobs
     */
    select?: checkpoint_blobsSelect<ExtArgs> | null
    /**
     * Filter, which checkpoint_blobs to fetch.
     */
    where?: checkpoint_blobsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of checkpoint_blobs to fetch.
     */
    orderBy?: checkpoint_blobsOrderByWithRelationInput | checkpoint_blobsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for checkpoint_blobs.
     */
    cursor?: checkpoint_blobsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` checkpoint_blobs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` checkpoint_blobs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of checkpoint_blobs.
     */
    distinct?: Checkpoint_blobsScalarFieldEnum | Checkpoint_blobsScalarFieldEnum[]
  }

  /**
   * checkpoint_blobs findFirstOrThrow
   */
  export type checkpoint_blobsFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the checkpoint_blobs
     */
    select?: checkpoint_blobsSelect<ExtArgs> | null
    /**
     * Filter, which checkpoint_blobs to fetch.
     */
    where?: checkpoint_blobsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of checkpoint_blobs to fetch.
     */
    orderBy?: checkpoint_blobsOrderByWithRelationInput | checkpoint_blobsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for checkpoint_blobs.
     */
    cursor?: checkpoint_blobsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` checkpoint_blobs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` checkpoint_blobs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of checkpoint_blobs.
     */
    distinct?: Checkpoint_blobsScalarFieldEnum | Checkpoint_blobsScalarFieldEnum[]
  }

  /**
   * checkpoint_blobs findMany
   */
  export type checkpoint_blobsFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the checkpoint_blobs
     */
    select?: checkpoint_blobsSelect<ExtArgs> | null
    /**
     * Filter, which checkpoint_blobs to fetch.
     */
    where?: checkpoint_blobsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of checkpoint_blobs to fetch.
     */
    orderBy?: checkpoint_blobsOrderByWithRelationInput | checkpoint_blobsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing checkpoint_blobs.
     */
    cursor?: checkpoint_blobsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` checkpoint_blobs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` checkpoint_blobs.
     */
    skip?: number
    distinct?: Checkpoint_blobsScalarFieldEnum | Checkpoint_blobsScalarFieldEnum[]
  }

  /**
   * checkpoint_blobs create
   */
  export type checkpoint_blobsCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the checkpoint_blobs
     */
    select?: checkpoint_blobsSelect<ExtArgs> | null
    /**
     * The data needed to create a checkpoint_blobs.
     */
    data: XOR<checkpoint_blobsCreateInput, checkpoint_blobsUncheckedCreateInput>
  }

  /**
   * checkpoint_blobs createMany
   */
  export type checkpoint_blobsCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many checkpoint_blobs.
     */
    data: checkpoint_blobsCreateManyInput | checkpoint_blobsCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * checkpoint_blobs createManyAndReturn
   */
  export type checkpoint_blobsCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the checkpoint_blobs
     */
    select?: checkpoint_blobsSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many checkpoint_blobs.
     */
    data: checkpoint_blobsCreateManyInput | checkpoint_blobsCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * checkpoint_blobs update
   */
  export type checkpoint_blobsUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the checkpoint_blobs
     */
    select?: checkpoint_blobsSelect<ExtArgs> | null
    /**
     * The data needed to update a checkpoint_blobs.
     */
    data: XOR<checkpoint_blobsUpdateInput, checkpoint_blobsUncheckedUpdateInput>
    /**
     * Choose, which checkpoint_blobs to update.
     */
    where: checkpoint_blobsWhereUniqueInput
  }

  /**
   * checkpoint_blobs updateMany
   */
  export type checkpoint_blobsUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update checkpoint_blobs.
     */
    data: XOR<checkpoint_blobsUpdateManyMutationInput, checkpoint_blobsUncheckedUpdateManyInput>
    /**
     * Filter which checkpoint_blobs to update
     */
    where?: checkpoint_blobsWhereInput
  }

  /**
   * checkpoint_blobs upsert
   */
  export type checkpoint_blobsUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the checkpoint_blobs
     */
    select?: checkpoint_blobsSelect<ExtArgs> | null
    /**
     * The filter to search for the checkpoint_blobs to update in case it exists.
     */
    where: checkpoint_blobsWhereUniqueInput
    /**
     * In case the checkpoint_blobs found by the `where` argument doesn't exist, create a new checkpoint_blobs with this data.
     */
    create: XOR<checkpoint_blobsCreateInput, checkpoint_blobsUncheckedCreateInput>
    /**
     * In case the checkpoint_blobs was found with the provided `where` argument, update it with this data.
     */
    update: XOR<checkpoint_blobsUpdateInput, checkpoint_blobsUncheckedUpdateInput>
  }

  /**
   * checkpoint_blobs delete
   */
  export type checkpoint_blobsDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the checkpoint_blobs
     */
    select?: checkpoint_blobsSelect<ExtArgs> | null
    /**
     * Filter which checkpoint_blobs to delete.
     */
    where: checkpoint_blobsWhereUniqueInput
  }

  /**
   * checkpoint_blobs deleteMany
   */
  export type checkpoint_blobsDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which checkpoint_blobs to delete
     */
    where?: checkpoint_blobsWhereInput
  }

  /**
   * checkpoint_blobs without action
   */
  export type checkpoint_blobsDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the checkpoint_blobs
     */
    select?: checkpoint_blobsSelect<ExtArgs> | null
  }


  /**
   * Model checkpoint_migrations
   */

  export type AggregateCheckpoint_migrations = {
    _count: Checkpoint_migrationsCountAggregateOutputType | null
    _avg: Checkpoint_migrationsAvgAggregateOutputType | null
    _sum: Checkpoint_migrationsSumAggregateOutputType | null
    _min: Checkpoint_migrationsMinAggregateOutputType | null
    _max: Checkpoint_migrationsMaxAggregateOutputType | null
  }

  export type Checkpoint_migrationsAvgAggregateOutputType = {
    v: number | null
  }

  export type Checkpoint_migrationsSumAggregateOutputType = {
    v: number | null
  }

  export type Checkpoint_migrationsMinAggregateOutputType = {
    v: number | null
  }

  export type Checkpoint_migrationsMaxAggregateOutputType = {
    v: number | null
  }

  export type Checkpoint_migrationsCountAggregateOutputType = {
    v: number
    _all: number
  }


  export type Checkpoint_migrationsAvgAggregateInputType = {
    v?: true
  }

  export type Checkpoint_migrationsSumAggregateInputType = {
    v?: true
  }

  export type Checkpoint_migrationsMinAggregateInputType = {
    v?: true
  }

  export type Checkpoint_migrationsMaxAggregateInputType = {
    v?: true
  }

  export type Checkpoint_migrationsCountAggregateInputType = {
    v?: true
    _all?: true
  }

  export type Checkpoint_migrationsAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which checkpoint_migrations to aggregate.
     */
    where?: checkpoint_migrationsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of checkpoint_migrations to fetch.
     */
    orderBy?: checkpoint_migrationsOrderByWithRelationInput | checkpoint_migrationsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: checkpoint_migrationsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` checkpoint_migrations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` checkpoint_migrations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned checkpoint_migrations
    **/
    _count?: true | Checkpoint_migrationsCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: Checkpoint_migrationsAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: Checkpoint_migrationsSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: Checkpoint_migrationsMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: Checkpoint_migrationsMaxAggregateInputType
  }

  export type GetCheckpoint_migrationsAggregateType<T extends Checkpoint_migrationsAggregateArgs> = {
        [P in keyof T & keyof AggregateCheckpoint_migrations]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateCheckpoint_migrations[P]>
      : GetScalarType<T[P], AggregateCheckpoint_migrations[P]>
  }




  export type checkpoint_migrationsGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: checkpoint_migrationsWhereInput
    orderBy?: checkpoint_migrationsOrderByWithAggregationInput | checkpoint_migrationsOrderByWithAggregationInput[]
    by: Checkpoint_migrationsScalarFieldEnum[] | Checkpoint_migrationsScalarFieldEnum
    having?: checkpoint_migrationsScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: Checkpoint_migrationsCountAggregateInputType | true
    _avg?: Checkpoint_migrationsAvgAggregateInputType
    _sum?: Checkpoint_migrationsSumAggregateInputType
    _min?: Checkpoint_migrationsMinAggregateInputType
    _max?: Checkpoint_migrationsMaxAggregateInputType
  }

  export type Checkpoint_migrationsGroupByOutputType = {
    v: number
    _count: Checkpoint_migrationsCountAggregateOutputType | null
    _avg: Checkpoint_migrationsAvgAggregateOutputType | null
    _sum: Checkpoint_migrationsSumAggregateOutputType | null
    _min: Checkpoint_migrationsMinAggregateOutputType | null
    _max: Checkpoint_migrationsMaxAggregateOutputType | null
  }

  type GetCheckpoint_migrationsGroupByPayload<T extends checkpoint_migrationsGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<Checkpoint_migrationsGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof Checkpoint_migrationsGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], Checkpoint_migrationsGroupByOutputType[P]>
            : GetScalarType<T[P], Checkpoint_migrationsGroupByOutputType[P]>
        }
      >
    >


  export type checkpoint_migrationsSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    v?: boolean
  }, ExtArgs["result"]["checkpoint_migrations"]>

  export type checkpoint_migrationsSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    v?: boolean
  }, ExtArgs["result"]["checkpoint_migrations"]>

  export type checkpoint_migrationsSelectScalar = {
    v?: boolean
  }


  export type $checkpoint_migrationsPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "checkpoint_migrations"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      v: number
    }, ExtArgs["result"]["checkpoint_migrations"]>
    composites: {}
  }

  type checkpoint_migrationsGetPayload<S extends boolean | null | undefined | checkpoint_migrationsDefaultArgs> = $Result.GetResult<Prisma.$checkpoint_migrationsPayload, S>

  type checkpoint_migrationsCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<checkpoint_migrationsFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: Checkpoint_migrationsCountAggregateInputType | true
    }

  export interface checkpoint_migrationsDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['checkpoint_migrations'], meta: { name: 'checkpoint_migrations' } }
    /**
     * Find zero or one Checkpoint_migrations that matches the filter.
     * @param {checkpoint_migrationsFindUniqueArgs} args - Arguments to find a Checkpoint_migrations
     * @example
     * // Get one Checkpoint_migrations
     * const checkpoint_migrations = await prisma.checkpoint_migrations.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends checkpoint_migrationsFindUniqueArgs>(args: SelectSubset<T, checkpoint_migrationsFindUniqueArgs<ExtArgs>>): Prisma__checkpoint_migrationsClient<$Result.GetResult<Prisma.$checkpoint_migrationsPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one Checkpoint_migrations that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {checkpoint_migrationsFindUniqueOrThrowArgs} args - Arguments to find a Checkpoint_migrations
     * @example
     * // Get one Checkpoint_migrations
     * const checkpoint_migrations = await prisma.checkpoint_migrations.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends checkpoint_migrationsFindUniqueOrThrowArgs>(args: SelectSubset<T, checkpoint_migrationsFindUniqueOrThrowArgs<ExtArgs>>): Prisma__checkpoint_migrationsClient<$Result.GetResult<Prisma.$checkpoint_migrationsPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first Checkpoint_migrations that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {checkpoint_migrationsFindFirstArgs} args - Arguments to find a Checkpoint_migrations
     * @example
     * // Get one Checkpoint_migrations
     * const checkpoint_migrations = await prisma.checkpoint_migrations.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends checkpoint_migrationsFindFirstArgs>(args?: SelectSubset<T, checkpoint_migrationsFindFirstArgs<ExtArgs>>): Prisma__checkpoint_migrationsClient<$Result.GetResult<Prisma.$checkpoint_migrationsPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first Checkpoint_migrations that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {checkpoint_migrationsFindFirstOrThrowArgs} args - Arguments to find a Checkpoint_migrations
     * @example
     * // Get one Checkpoint_migrations
     * const checkpoint_migrations = await prisma.checkpoint_migrations.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends checkpoint_migrationsFindFirstOrThrowArgs>(args?: SelectSubset<T, checkpoint_migrationsFindFirstOrThrowArgs<ExtArgs>>): Prisma__checkpoint_migrationsClient<$Result.GetResult<Prisma.$checkpoint_migrationsPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more Checkpoint_migrations that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {checkpoint_migrationsFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Checkpoint_migrations
     * const checkpoint_migrations = await prisma.checkpoint_migrations.findMany()
     * 
     * // Get first 10 Checkpoint_migrations
     * const checkpoint_migrations = await prisma.checkpoint_migrations.findMany({ take: 10 })
     * 
     * // Only select the `v`
     * const checkpoint_migrationsWithVOnly = await prisma.checkpoint_migrations.findMany({ select: { v: true } })
     * 
     */
    findMany<T extends checkpoint_migrationsFindManyArgs>(args?: SelectSubset<T, checkpoint_migrationsFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$checkpoint_migrationsPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a Checkpoint_migrations.
     * @param {checkpoint_migrationsCreateArgs} args - Arguments to create a Checkpoint_migrations.
     * @example
     * // Create one Checkpoint_migrations
     * const Checkpoint_migrations = await prisma.checkpoint_migrations.create({
     *   data: {
     *     // ... data to create a Checkpoint_migrations
     *   }
     * })
     * 
     */
    create<T extends checkpoint_migrationsCreateArgs>(args: SelectSubset<T, checkpoint_migrationsCreateArgs<ExtArgs>>): Prisma__checkpoint_migrationsClient<$Result.GetResult<Prisma.$checkpoint_migrationsPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many Checkpoint_migrations.
     * @param {checkpoint_migrationsCreateManyArgs} args - Arguments to create many Checkpoint_migrations.
     * @example
     * // Create many Checkpoint_migrations
     * const checkpoint_migrations = await prisma.checkpoint_migrations.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends checkpoint_migrationsCreateManyArgs>(args?: SelectSubset<T, checkpoint_migrationsCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Checkpoint_migrations and returns the data saved in the database.
     * @param {checkpoint_migrationsCreateManyAndReturnArgs} args - Arguments to create many Checkpoint_migrations.
     * @example
     * // Create many Checkpoint_migrations
     * const checkpoint_migrations = await prisma.checkpoint_migrations.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Checkpoint_migrations and only return the `v`
     * const checkpoint_migrationsWithVOnly = await prisma.checkpoint_migrations.createManyAndReturn({ 
     *   select: { v: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends checkpoint_migrationsCreateManyAndReturnArgs>(args?: SelectSubset<T, checkpoint_migrationsCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$checkpoint_migrationsPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a Checkpoint_migrations.
     * @param {checkpoint_migrationsDeleteArgs} args - Arguments to delete one Checkpoint_migrations.
     * @example
     * // Delete one Checkpoint_migrations
     * const Checkpoint_migrations = await prisma.checkpoint_migrations.delete({
     *   where: {
     *     // ... filter to delete one Checkpoint_migrations
     *   }
     * })
     * 
     */
    delete<T extends checkpoint_migrationsDeleteArgs>(args: SelectSubset<T, checkpoint_migrationsDeleteArgs<ExtArgs>>): Prisma__checkpoint_migrationsClient<$Result.GetResult<Prisma.$checkpoint_migrationsPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one Checkpoint_migrations.
     * @param {checkpoint_migrationsUpdateArgs} args - Arguments to update one Checkpoint_migrations.
     * @example
     * // Update one Checkpoint_migrations
     * const checkpoint_migrations = await prisma.checkpoint_migrations.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends checkpoint_migrationsUpdateArgs>(args: SelectSubset<T, checkpoint_migrationsUpdateArgs<ExtArgs>>): Prisma__checkpoint_migrationsClient<$Result.GetResult<Prisma.$checkpoint_migrationsPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more Checkpoint_migrations.
     * @param {checkpoint_migrationsDeleteManyArgs} args - Arguments to filter Checkpoint_migrations to delete.
     * @example
     * // Delete a few Checkpoint_migrations
     * const { count } = await prisma.checkpoint_migrations.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends checkpoint_migrationsDeleteManyArgs>(args?: SelectSubset<T, checkpoint_migrationsDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Checkpoint_migrations.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {checkpoint_migrationsUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Checkpoint_migrations
     * const checkpoint_migrations = await prisma.checkpoint_migrations.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends checkpoint_migrationsUpdateManyArgs>(args: SelectSubset<T, checkpoint_migrationsUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Checkpoint_migrations.
     * @param {checkpoint_migrationsUpsertArgs} args - Arguments to update or create a Checkpoint_migrations.
     * @example
     * // Update or create a Checkpoint_migrations
     * const checkpoint_migrations = await prisma.checkpoint_migrations.upsert({
     *   create: {
     *     // ... data to create a Checkpoint_migrations
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Checkpoint_migrations we want to update
     *   }
     * })
     */
    upsert<T extends checkpoint_migrationsUpsertArgs>(args: SelectSubset<T, checkpoint_migrationsUpsertArgs<ExtArgs>>): Prisma__checkpoint_migrationsClient<$Result.GetResult<Prisma.$checkpoint_migrationsPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of Checkpoint_migrations.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {checkpoint_migrationsCountArgs} args - Arguments to filter Checkpoint_migrations to count.
     * @example
     * // Count the number of Checkpoint_migrations
     * const count = await prisma.checkpoint_migrations.count({
     *   where: {
     *     // ... the filter for the Checkpoint_migrations we want to count
     *   }
     * })
    **/
    count<T extends checkpoint_migrationsCountArgs>(
      args?: Subset<T, checkpoint_migrationsCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], Checkpoint_migrationsCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Checkpoint_migrations.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Checkpoint_migrationsAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends Checkpoint_migrationsAggregateArgs>(args: Subset<T, Checkpoint_migrationsAggregateArgs>): Prisma.PrismaPromise<GetCheckpoint_migrationsAggregateType<T>>

    /**
     * Group by Checkpoint_migrations.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {checkpoint_migrationsGroupByArgs} args - Group by arguments.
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
      T extends checkpoint_migrationsGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: checkpoint_migrationsGroupByArgs['orderBy'] }
        : { orderBy?: checkpoint_migrationsGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, checkpoint_migrationsGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCheckpoint_migrationsGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the checkpoint_migrations model
   */
  readonly fields: checkpoint_migrationsFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for checkpoint_migrations.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__checkpoint_migrationsClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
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
   * Fields of the checkpoint_migrations model
   */ 
  interface checkpoint_migrationsFieldRefs {
    readonly v: FieldRef<"checkpoint_migrations", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * checkpoint_migrations findUnique
   */
  export type checkpoint_migrationsFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the checkpoint_migrations
     */
    select?: checkpoint_migrationsSelect<ExtArgs> | null
    /**
     * Filter, which checkpoint_migrations to fetch.
     */
    where: checkpoint_migrationsWhereUniqueInput
  }

  /**
   * checkpoint_migrations findUniqueOrThrow
   */
  export type checkpoint_migrationsFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the checkpoint_migrations
     */
    select?: checkpoint_migrationsSelect<ExtArgs> | null
    /**
     * Filter, which checkpoint_migrations to fetch.
     */
    where: checkpoint_migrationsWhereUniqueInput
  }

  /**
   * checkpoint_migrations findFirst
   */
  export type checkpoint_migrationsFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the checkpoint_migrations
     */
    select?: checkpoint_migrationsSelect<ExtArgs> | null
    /**
     * Filter, which checkpoint_migrations to fetch.
     */
    where?: checkpoint_migrationsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of checkpoint_migrations to fetch.
     */
    orderBy?: checkpoint_migrationsOrderByWithRelationInput | checkpoint_migrationsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for checkpoint_migrations.
     */
    cursor?: checkpoint_migrationsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` checkpoint_migrations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` checkpoint_migrations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of checkpoint_migrations.
     */
    distinct?: Checkpoint_migrationsScalarFieldEnum | Checkpoint_migrationsScalarFieldEnum[]
  }

  /**
   * checkpoint_migrations findFirstOrThrow
   */
  export type checkpoint_migrationsFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the checkpoint_migrations
     */
    select?: checkpoint_migrationsSelect<ExtArgs> | null
    /**
     * Filter, which checkpoint_migrations to fetch.
     */
    where?: checkpoint_migrationsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of checkpoint_migrations to fetch.
     */
    orderBy?: checkpoint_migrationsOrderByWithRelationInput | checkpoint_migrationsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for checkpoint_migrations.
     */
    cursor?: checkpoint_migrationsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` checkpoint_migrations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` checkpoint_migrations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of checkpoint_migrations.
     */
    distinct?: Checkpoint_migrationsScalarFieldEnum | Checkpoint_migrationsScalarFieldEnum[]
  }

  /**
   * checkpoint_migrations findMany
   */
  export type checkpoint_migrationsFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the checkpoint_migrations
     */
    select?: checkpoint_migrationsSelect<ExtArgs> | null
    /**
     * Filter, which checkpoint_migrations to fetch.
     */
    where?: checkpoint_migrationsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of checkpoint_migrations to fetch.
     */
    orderBy?: checkpoint_migrationsOrderByWithRelationInput | checkpoint_migrationsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing checkpoint_migrations.
     */
    cursor?: checkpoint_migrationsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` checkpoint_migrations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` checkpoint_migrations.
     */
    skip?: number
    distinct?: Checkpoint_migrationsScalarFieldEnum | Checkpoint_migrationsScalarFieldEnum[]
  }

  /**
   * checkpoint_migrations create
   */
  export type checkpoint_migrationsCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the checkpoint_migrations
     */
    select?: checkpoint_migrationsSelect<ExtArgs> | null
    /**
     * The data needed to create a checkpoint_migrations.
     */
    data: XOR<checkpoint_migrationsCreateInput, checkpoint_migrationsUncheckedCreateInput>
  }

  /**
   * checkpoint_migrations createMany
   */
  export type checkpoint_migrationsCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many checkpoint_migrations.
     */
    data: checkpoint_migrationsCreateManyInput | checkpoint_migrationsCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * checkpoint_migrations createManyAndReturn
   */
  export type checkpoint_migrationsCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the checkpoint_migrations
     */
    select?: checkpoint_migrationsSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many checkpoint_migrations.
     */
    data: checkpoint_migrationsCreateManyInput | checkpoint_migrationsCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * checkpoint_migrations update
   */
  export type checkpoint_migrationsUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the checkpoint_migrations
     */
    select?: checkpoint_migrationsSelect<ExtArgs> | null
    /**
     * The data needed to update a checkpoint_migrations.
     */
    data: XOR<checkpoint_migrationsUpdateInput, checkpoint_migrationsUncheckedUpdateInput>
    /**
     * Choose, which checkpoint_migrations to update.
     */
    where: checkpoint_migrationsWhereUniqueInput
  }

  /**
   * checkpoint_migrations updateMany
   */
  export type checkpoint_migrationsUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update checkpoint_migrations.
     */
    data: XOR<checkpoint_migrationsUpdateManyMutationInput, checkpoint_migrationsUncheckedUpdateManyInput>
    /**
     * Filter which checkpoint_migrations to update
     */
    where?: checkpoint_migrationsWhereInput
  }

  /**
   * checkpoint_migrations upsert
   */
  export type checkpoint_migrationsUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the checkpoint_migrations
     */
    select?: checkpoint_migrationsSelect<ExtArgs> | null
    /**
     * The filter to search for the checkpoint_migrations to update in case it exists.
     */
    where: checkpoint_migrationsWhereUniqueInput
    /**
     * In case the checkpoint_migrations found by the `where` argument doesn't exist, create a new checkpoint_migrations with this data.
     */
    create: XOR<checkpoint_migrationsCreateInput, checkpoint_migrationsUncheckedCreateInput>
    /**
     * In case the checkpoint_migrations was found with the provided `where` argument, update it with this data.
     */
    update: XOR<checkpoint_migrationsUpdateInput, checkpoint_migrationsUncheckedUpdateInput>
  }

  /**
   * checkpoint_migrations delete
   */
  export type checkpoint_migrationsDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the checkpoint_migrations
     */
    select?: checkpoint_migrationsSelect<ExtArgs> | null
    /**
     * Filter which checkpoint_migrations to delete.
     */
    where: checkpoint_migrationsWhereUniqueInput
  }

  /**
   * checkpoint_migrations deleteMany
   */
  export type checkpoint_migrationsDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which checkpoint_migrations to delete
     */
    where?: checkpoint_migrationsWhereInput
  }

  /**
   * checkpoint_migrations without action
   */
  export type checkpoint_migrationsDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the checkpoint_migrations
     */
    select?: checkpoint_migrationsSelect<ExtArgs> | null
  }


  /**
   * Model checkpoint_writes
   */

  export type AggregateCheckpoint_writes = {
    _count: Checkpoint_writesCountAggregateOutputType | null
    _avg: Checkpoint_writesAvgAggregateOutputType | null
    _sum: Checkpoint_writesSumAggregateOutputType | null
    _min: Checkpoint_writesMinAggregateOutputType | null
    _max: Checkpoint_writesMaxAggregateOutputType | null
  }

  export type Checkpoint_writesAvgAggregateOutputType = {
    idx: number | null
  }

  export type Checkpoint_writesSumAggregateOutputType = {
    idx: number | null
  }

  export type Checkpoint_writesMinAggregateOutputType = {
    thread_id: string | null
    checkpoint_ns: string | null
    checkpoint_id: string | null
    task_id: string | null
    idx: number | null
    channel: string | null
    type: string | null
    blob: Buffer | null
  }

  export type Checkpoint_writesMaxAggregateOutputType = {
    thread_id: string | null
    checkpoint_ns: string | null
    checkpoint_id: string | null
    task_id: string | null
    idx: number | null
    channel: string | null
    type: string | null
    blob: Buffer | null
  }

  export type Checkpoint_writesCountAggregateOutputType = {
    thread_id: number
    checkpoint_ns: number
    checkpoint_id: number
    task_id: number
    idx: number
    channel: number
    type: number
    blob: number
    _all: number
  }


  export type Checkpoint_writesAvgAggregateInputType = {
    idx?: true
  }

  export type Checkpoint_writesSumAggregateInputType = {
    idx?: true
  }

  export type Checkpoint_writesMinAggregateInputType = {
    thread_id?: true
    checkpoint_ns?: true
    checkpoint_id?: true
    task_id?: true
    idx?: true
    channel?: true
    type?: true
    blob?: true
  }

  export type Checkpoint_writesMaxAggregateInputType = {
    thread_id?: true
    checkpoint_ns?: true
    checkpoint_id?: true
    task_id?: true
    idx?: true
    channel?: true
    type?: true
    blob?: true
  }

  export type Checkpoint_writesCountAggregateInputType = {
    thread_id?: true
    checkpoint_ns?: true
    checkpoint_id?: true
    task_id?: true
    idx?: true
    channel?: true
    type?: true
    blob?: true
    _all?: true
  }

  export type Checkpoint_writesAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which checkpoint_writes to aggregate.
     */
    where?: checkpoint_writesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of checkpoint_writes to fetch.
     */
    orderBy?: checkpoint_writesOrderByWithRelationInput | checkpoint_writesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: checkpoint_writesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` checkpoint_writes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` checkpoint_writes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned checkpoint_writes
    **/
    _count?: true | Checkpoint_writesCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: Checkpoint_writesAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: Checkpoint_writesSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: Checkpoint_writesMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: Checkpoint_writesMaxAggregateInputType
  }

  export type GetCheckpoint_writesAggregateType<T extends Checkpoint_writesAggregateArgs> = {
        [P in keyof T & keyof AggregateCheckpoint_writes]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateCheckpoint_writes[P]>
      : GetScalarType<T[P], AggregateCheckpoint_writes[P]>
  }




  export type checkpoint_writesGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: checkpoint_writesWhereInput
    orderBy?: checkpoint_writesOrderByWithAggregationInput | checkpoint_writesOrderByWithAggregationInput[]
    by: Checkpoint_writesScalarFieldEnum[] | Checkpoint_writesScalarFieldEnum
    having?: checkpoint_writesScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: Checkpoint_writesCountAggregateInputType | true
    _avg?: Checkpoint_writesAvgAggregateInputType
    _sum?: Checkpoint_writesSumAggregateInputType
    _min?: Checkpoint_writesMinAggregateInputType
    _max?: Checkpoint_writesMaxAggregateInputType
  }

  export type Checkpoint_writesGroupByOutputType = {
    thread_id: string
    checkpoint_ns: string
    checkpoint_id: string
    task_id: string
    idx: number
    channel: string
    type: string | null
    blob: Buffer
    _count: Checkpoint_writesCountAggregateOutputType | null
    _avg: Checkpoint_writesAvgAggregateOutputType | null
    _sum: Checkpoint_writesSumAggregateOutputType | null
    _min: Checkpoint_writesMinAggregateOutputType | null
    _max: Checkpoint_writesMaxAggregateOutputType | null
  }

  type GetCheckpoint_writesGroupByPayload<T extends checkpoint_writesGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<Checkpoint_writesGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof Checkpoint_writesGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], Checkpoint_writesGroupByOutputType[P]>
            : GetScalarType<T[P], Checkpoint_writesGroupByOutputType[P]>
        }
      >
    >


  export type checkpoint_writesSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    thread_id?: boolean
    checkpoint_ns?: boolean
    checkpoint_id?: boolean
    task_id?: boolean
    idx?: boolean
    channel?: boolean
    type?: boolean
    blob?: boolean
  }, ExtArgs["result"]["checkpoint_writes"]>

  export type checkpoint_writesSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    thread_id?: boolean
    checkpoint_ns?: boolean
    checkpoint_id?: boolean
    task_id?: boolean
    idx?: boolean
    channel?: boolean
    type?: boolean
    blob?: boolean
  }, ExtArgs["result"]["checkpoint_writes"]>

  export type checkpoint_writesSelectScalar = {
    thread_id?: boolean
    checkpoint_ns?: boolean
    checkpoint_id?: boolean
    task_id?: boolean
    idx?: boolean
    channel?: boolean
    type?: boolean
    blob?: boolean
  }


  export type $checkpoint_writesPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "checkpoint_writes"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      thread_id: string
      checkpoint_ns: string
      checkpoint_id: string
      task_id: string
      idx: number
      channel: string
      type: string | null
      blob: Buffer
    }, ExtArgs["result"]["checkpoint_writes"]>
    composites: {}
  }

  type checkpoint_writesGetPayload<S extends boolean | null | undefined | checkpoint_writesDefaultArgs> = $Result.GetResult<Prisma.$checkpoint_writesPayload, S>

  type checkpoint_writesCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<checkpoint_writesFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: Checkpoint_writesCountAggregateInputType | true
    }

  export interface checkpoint_writesDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['checkpoint_writes'], meta: { name: 'checkpoint_writes' } }
    /**
     * Find zero or one Checkpoint_writes that matches the filter.
     * @param {checkpoint_writesFindUniqueArgs} args - Arguments to find a Checkpoint_writes
     * @example
     * // Get one Checkpoint_writes
     * const checkpoint_writes = await prisma.checkpoint_writes.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends checkpoint_writesFindUniqueArgs>(args: SelectSubset<T, checkpoint_writesFindUniqueArgs<ExtArgs>>): Prisma__checkpoint_writesClient<$Result.GetResult<Prisma.$checkpoint_writesPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one Checkpoint_writes that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {checkpoint_writesFindUniqueOrThrowArgs} args - Arguments to find a Checkpoint_writes
     * @example
     * // Get one Checkpoint_writes
     * const checkpoint_writes = await prisma.checkpoint_writes.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends checkpoint_writesFindUniqueOrThrowArgs>(args: SelectSubset<T, checkpoint_writesFindUniqueOrThrowArgs<ExtArgs>>): Prisma__checkpoint_writesClient<$Result.GetResult<Prisma.$checkpoint_writesPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first Checkpoint_writes that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {checkpoint_writesFindFirstArgs} args - Arguments to find a Checkpoint_writes
     * @example
     * // Get one Checkpoint_writes
     * const checkpoint_writes = await prisma.checkpoint_writes.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends checkpoint_writesFindFirstArgs>(args?: SelectSubset<T, checkpoint_writesFindFirstArgs<ExtArgs>>): Prisma__checkpoint_writesClient<$Result.GetResult<Prisma.$checkpoint_writesPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first Checkpoint_writes that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {checkpoint_writesFindFirstOrThrowArgs} args - Arguments to find a Checkpoint_writes
     * @example
     * // Get one Checkpoint_writes
     * const checkpoint_writes = await prisma.checkpoint_writes.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends checkpoint_writesFindFirstOrThrowArgs>(args?: SelectSubset<T, checkpoint_writesFindFirstOrThrowArgs<ExtArgs>>): Prisma__checkpoint_writesClient<$Result.GetResult<Prisma.$checkpoint_writesPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more Checkpoint_writes that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {checkpoint_writesFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Checkpoint_writes
     * const checkpoint_writes = await prisma.checkpoint_writes.findMany()
     * 
     * // Get first 10 Checkpoint_writes
     * const checkpoint_writes = await prisma.checkpoint_writes.findMany({ take: 10 })
     * 
     * // Only select the `thread_id`
     * const checkpoint_writesWithThread_idOnly = await prisma.checkpoint_writes.findMany({ select: { thread_id: true } })
     * 
     */
    findMany<T extends checkpoint_writesFindManyArgs>(args?: SelectSubset<T, checkpoint_writesFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$checkpoint_writesPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a Checkpoint_writes.
     * @param {checkpoint_writesCreateArgs} args - Arguments to create a Checkpoint_writes.
     * @example
     * // Create one Checkpoint_writes
     * const Checkpoint_writes = await prisma.checkpoint_writes.create({
     *   data: {
     *     // ... data to create a Checkpoint_writes
     *   }
     * })
     * 
     */
    create<T extends checkpoint_writesCreateArgs>(args: SelectSubset<T, checkpoint_writesCreateArgs<ExtArgs>>): Prisma__checkpoint_writesClient<$Result.GetResult<Prisma.$checkpoint_writesPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many Checkpoint_writes.
     * @param {checkpoint_writesCreateManyArgs} args - Arguments to create many Checkpoint_writes.
     * @example
     * // Create many Checkpoint_writes
     * const checkpoint_writes = await prisma.checkpoint_writes.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends checkpoint_writesCreateManyArgs>(args?: SelectSubset<T, checkpoint_writesCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Checkpoint_writes and returns the data saved in the database.
     * @param {checkpoint_writesCreateManyAndReturnArgs} args - Arguments to create many Checkpoint_writes.
     * @example
     * // Create many Checkpoint_writes
     * const checkpoint_writes = await prisma.checkpoint_writes.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Checkpoint_writes and only return the `thread_id`
     * const checkpoint_writesWithThread_idOnly = await prisma.checkpoint_writes.createManyAndReturn({ 
     *   select: { thread_id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends checkpoint_writesCreateManyAndReturnArgs>(args?: SelectSubset<T, checkpoint_writesCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$checkpoint_writesPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a Checkpoint_writes.
     * @param {checkpoint_writesDeleteArgs} args - Arguments to delete one Checkpoint_writes.
     * @example
     * // Delete one Checkpoint_writes
     * const Checkpoint_writes = await prisma.checkpoint_writes.delete({
     *   where: {
     *     // ... filter to delete one Checkpoint_writes
     *   }
     * })
     * 
     */
    delete<T extends checkpoint_writesDeleteArgs>(args: SelectSubset<T, checkpoint_writesDeleteArgs<ExtArgs>>): Prisma__checkpoint_writesClient<$Result.GetResult<Prisma.$checkpoint_writesPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one Checkpoint_writes.
     * @param {checkpoint_writesUpdateArgs} args - Arguments to update one Checkpoint_writes.
     * @example
     * // Update one Checkpoint_writes
     * const checkpoint_writes = await prisma.checkpoint_writes.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends checkpoint_writesUpdateArgs>(args: SelectSubset<T, checkpoint_writesUpdateArgs<ExtArgs>>): Prisma__checkpoint_writesClient<$Result.GetResult<Prisma.$checkpoint_writesPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more Checkpoint_writes.
     * @param {checkpoint_writesDeleteManyArgs} args - Arguments to filter Checkpoint_writes to delete.
     * @example
     * // Delete a few Checkpoint_writes
     * const { count } = await prisma.checkpoint_writes.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends checkpoint_writesDeleteManyArgs>(args?: SelectSubset<T, checkpoint_writesDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Checkpoint_writes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {checkpoint_writesUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Checkpoint_writes
     * const checkpoint_writes = await prisma.checkpoint_writes.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends checkpoint_writesUpdateManyArgs>(args: SelectSubset<T, checkpoint_writesUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Checkpoint_writes.
     * @param {checkpoint_writesUpsertArgs} args - Arguments to update or create a Checkpoint_writes.
     * @example
     * // Update or create a Checkpoint_writes
     * const checkpoint_writes = await prisma.checkpoint_writes.upsert({
     *   create: {
     *     // ... data to create a Checkpoint_writes
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Checkpoint_writes we want to update
     *   }
     * })
     */
    upsert<T extends checkpoint_writesUpsertArgs>(args: SelectSubset<T, checkpoint_writesUpsertArgs<ExtArgs>>): Prisma__checkpoint_writesClient<$Result.GetResult<Prisma.$checkpoint_writesPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of Checkpoint_writes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {checkpoint_writesCountArgs} args - Arguments to filter Checkpoint_writes to count.
     * @example
     * // Count the number of Checkpoint_writes
     * const count = await prisma.checkpoint_writes.count({
     *   where: {
     *     // ... the filter for the Checkpoint_writes we want to count
     *   }
     * })
    **/
    count<T extends checkpoint_writesCountArgs>(
      args?: Subset<T, checkpoint_writesCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], Checkpoint_writesCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Checkpoint_writes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Checkpoint_writesAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends Checkpoint_writesAggregateArgs>(args: Subset<T, Checkpoint_writesAggregateArgs>): Prisma.PrismaPromise<GetCheckpoint_writesAggregateType<T>>

    /**
     * Group by Checkpoint_writes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {checkpoint_writesGroupByArgs} args - Group by arguments.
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
      T extends checkpoint_writesGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: checkpoint_writesGroupByArgs['orderBy'] }
        : { orderBy?: checkpoint_writesGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, checkpoint_writesGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCheckpoint_writesGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the checkpoint_writes model
   */
  readonly fields: checkpoint_writesFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for checkpoint_writes.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__checkpoint_writesClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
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
   * Fields of the checkpoint_writes model
   */ 
  interface checkpoint_writesFieldRefs {
    readonly thread_id: FieldRef<"checkpoint_writes", 'String'>
    readonly checkpoint_ns: FieldRef<"checkpoint_writes", 'String'>
    readonly checkpoint_id: FieldRef<"checkpoint_writes", 'String'>
    readonly task_id: FieldRef<"checkpoint_writes", 'String'>
    readonly idx: FieldRef<"checkpoint_writes", 'Int'>
    readonly channel: FieldRef<"checkpoint_writes", 'String'>
    readonly type: FieldRef<"checkpoint_writes", 'String'>
    readonly blob: FieldRef<"checkpoint_writes", 'Bytes'>
  }
    

  // Custom InputTypes
  /**
   * checkpoint_writes findUnique
   */
  export type checkpoint_writesFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the checkpoint_writes
     */
    select?: checkpoint_writesSelect<ExtArgs> | null
    /**
     * Filter, which checkpoint_writes to fetch.
     */
    where: checkpoint_writesWhereUniqueInput
  }

  /**
   * checkpoint_writes findUniqueOrThrow
   */
  export type checkpoint_writesFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the checkpoint_writes
     */
    select?: checkpoint_writesSelect<ExtArgs> | null
    /**
     * Filter, which checkpoint_writes to fetch.
     */
    where: checkpoint_writesWhereUniqueInput
  }

  /**
   * checkpoint_writes findFirst
   */
  export type checkpoint_writesFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the checkpoint_writes
     */
    select?: checkpoint_writesSelect<ExtArgs> | null
    /**
     * Filter, which checkpoint_writes to fetch.
     */
    where?: checkpoint_writesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of checkpoint_writes to fetch.
     */
    orderBy?: checkpoint_writesOrderByWithRelationInput | checkpoint_writesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for checkpoint_writes.
     */
    cursor?: checkpoint_writesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` checkpoint_writes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` checkpoint_writes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of checkpoint_writes.
     */
    distinct?: Checkpoint_writesScalarFieldEnum | Checkpoint_writesScalarFieldEnum[]
  }

  /**
   * checkpoint_writes findFirstOrThrow
   */
  export type checkpoint_writesFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the checkpoint_writes
     */
    select?: checkpoint_writesSelect<ExtArgs> | null
    /**
     * Filter, which checkpoint_writes to fetch.
     */
    where?: checkpoint_writesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of checkpoint_writes to fetch.
     */
    orderBy?: checkpoint_writesOrderByWithRelationInput | checkpoint_writesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for checkpoint_writes.
     */
    cursor?: checkpoint_writesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` checkpoint_writes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` checkpoint_writes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of checkpoint_writes.
     */
    distinct?: Checkpoint_writesScalarFieldEnum | Checkpoint_writesScalarFieldEnum[]
  }

  /**
   * checkpoint_writes findMany
   */
  export type checkpoint_writesFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the checkpoint_writes
     */
    select?: checkpoint_writesSelect<ExtArgs> | null
    /**
     * Filter, which checkpoint_writes to fetch.
     */
    where?: checkpoint_writesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of checkpoint_writes to fetch.
     */
    orderBy?: checkpoint_writesOrderByWithRelationInput | checkpoint_writesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing checkpoint_writes.
     */
    cursor?: checkpoint_writesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` checkpoint_writes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` checkpoint_writes.
     */
    skip?: number
    distinct?: Checkpoint_writesScalarFieldEnum | Checkpoint_writesScalarFieldEnum[]
  }

  /**
   * checkpoint_writes create
   */
  export type checkpoint_writesCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the checkpoint_writes
     */
    select?: checkpoint_writesSelect<ExtArgs> | null
    /**
     * The data needed to create a checkpoint_writes.
     */
    data: XOR<checkpoint_writesCreateInput, checkpoint_writesUncheckedCreateInput>
  }

  /**
   * checkpoint_writes createMany
   */
  export type checkpoint_writesCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many checkpoint_writes.
     */
    data: checkpoint_writesCreateManyInput | checkpoint_writesCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * checkpoint_writes createManyAndReturn
   */
  export type checkpoint_writesCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the checkpoint_writes
     */
    select?: checkpoint_writesSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many checkpoint_writes.
     */
    data: checkpoint_writesCreateManyInput | checkpoint_writesCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * checkpoint_writes update
   */
  export type checkpoint_writesUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the checkpoint_writes
     */
    select?: checkpoint_writesSelect<ExtArgs> | null
    /**
     * The data needed to update a checkpoint_writes.
     */
    data: XOR<checkpoint_writesUpdateInput, checkpoint_writesUncheckedUpdateInput>
    /**
     * Choose, which checkpoint_writes to update.
     */
    where: checkpoint_writesWhereUniqueInput
  }

  /**
   * checkpoint_writes updateMany
   */
  export type checkpoint_writesUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update checkpoint_writes.
     */
    data: XOR<checkpoint_writesUpdateManyMutationInput, checkpoint_writesUncheckedUpdateManyInput>
    /**
     * Filter which checkpoint_writes to update
     */
    where?: checkpoint_writesWhereInput
  }

  /**
   * checkpoint_writes upsert
   */
  export type checkpoint_writesUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the checkpoint_writes
     */
    select?: checkpoint_writesSelect<ExtArgs> | null
    /**
     * The filter to search for the checkpoint_writes to update in case it exists.
     */
    where: checkpoint_writesWhereUniqueInput
    /**
     * In case the checkpoint_writes found by the `where` argument doesn't exist, create a new checkpoint_writes with this data.
     */
    create: XOR<checkpoint_writesCreateInput, checkpoint_writesUncheckedCreateInput>
    /**
     * In case the checkpoint_writes was found with the provided `where` argument, update it with this data.
     */
    update: XOR<checkpoint_writesUpdateInput, checkpoint_writesUncheckedUpdateInput>
  }

  /**
   * checkpoint_writes delete
   */
  export type checkpoint_writesDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the checkpoint_writes
     */
    select?: checkpoint_writesSelect<ExtArgs> | null
    /**
     * Filter which checkpoint_writes to delete.
     */
    where: checkpoint_writesWhereUniqueInput
  }

  /**
   * checkpoint_writes deleteMany
   */
  export type checkpoint_writesDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which checkpoint_writes to delete
     */
    where?: checkpoint_writesWhereInput
  }

  /**
   * checkpoint_writes without action
   */
  export type checkpoint_writesDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the checkpoint_writes
     */
    select?: checkpoint_writesSelect<ExtArgs> | null
  }


  /**
   * Model checkpoints
   */

  export type AggregateCheckpoints = {
    _count: CheckpointsCountAggregateOutputType | null
    _min: CheckpointsMinAggregateOutputType | null
    _max: CheckpointsMaxAggregateOutputType | null
  }

  export type CheckpointsMinAggregateOutputType = {
    thread_id: string | null
    checkpoint_ns: string | null
    checkpoint_id: string | null
    parent_checkpoint_id: string | null
    type: string | null
  }

  export type CheckpointsMaxAggregateOutputType = {
    thread_id: string | null
    checkpoint_ns: string | null
    checkpoint_id: string | null
    parent_checkpoint_id: string | null
    type: string | null
  }

  export type CheckpointsCountAggregateOutputType = {
    thread_id: number
    checkpoint_ns: number
    checkpoint_id: number
    parent_checkpoint_id: number
    type: number
    checkpoint: number
    metadata: number
    _all: number
  }


  export type CheckpointsMinAggregateInputType = {
    thread_id?: true
    checkpoint_ns?: true
    checkpoint_id?: true
    parent_checkpoint_id?: true
    type?: true
  }

  export type CheckpointsMaxAggregateInputType = {
    thread_id?: true
    checkpoint_ns?: true
    checkpoint_id?: true
    parent_checkpoint_id?: true
    type?: true
  }

  export type CheckpointsCountAggregateInputType = {
    thread_id?: true
    checkpoint_ns?: true
    checkpoint_id?: true
    parent_checkpoint_id?: true
    type?: true
    checkpoint?: true
    metadata?: true
    _all?: true
  }

  export type CheckpointsAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which checkpoints to aggregate.
     */
    where?: checkpointsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of checkpoints to fetch.
     */
    orderBy?: checkpointsOrderByWithRelationInput | checkpointsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: checkpointsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` checkpoints from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` checkpoints.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned checkpoints
    **/
    _count?: true | CheckpointsCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: CheckpointsMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: CheckpointsMaxAggregateInputType
  }

  export type GetCheckpointsAggregateType<T extends CheckpointsAggregateArgs> = {
        [P in keyof T & keyof AggregateCheckpoints]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateCheckpoints[P]>
      : GetScalarType<T[P], AggregateCheckpoints[P]>
  }




  export type checkpointsGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: checkpointsWhereInput
    orderBy?: checkpointsOrderByWithAggregationInput | checkpointsOrderByWithAggregationInput[]
    by: CheckpointsScalarFieldEnum[] | CheckpointsScalarFieldEnum
    having?: checkpointsScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: CheckpointsCountAggregateInputType | true
    _min?: CheckpointsMinAggregateInputType
    _max?: CheckpointsMaxAggregateInputType
  }

  export type CheckpointsGroupByOutputType = {
    thread_id: string
    checkpoint_ns: string
    checkpoint_id: string
    parent_checkpoint_id: string | null
    type: string | null
    checkpoint: JsonValue
    metadata: JsonValue
    _count: CheckpointsCountAggregateOutputType | null
    _min: CheckpointsMinAggregateOutputType | null
    _max: CheckpointsMaxAggregateOutputType | null
  }

  type GetCheckpointsGroupByPayload<T extends checkpointsGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<CheckpointsGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof CheckpointsGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], CheckpointsGroupByOutputType[P]>
            : GetScalarType<T[P], CheckpointsGroupByOutputType[P]>
        }
      >
    >


  export type checkpointsSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    thread_id?: boolean
    checkpoint_ns?: boolean
    checkpoint_id?: boolean
    parent_checkpoint_id?: boolean
    type?: boolean
    checkpoint?: boolean
    metadata?: boolean
  }, ExtArgs["result"]["checkpoints"]>

  export type checkpointsSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    thread_id?: boolean
    checkpoint_ns?: boolean
    checkpoint_id?: boolean
    parent_checkpoint_id?: boolean
    type?: boolean
    checkpoint?: boolean
    metadata?: boolean
  }, ExtArgs["result"]["checkpoints"]>

  export type checkpointsSelectScalar = {
    thread_id?: boolean
    checkpoint_ns?: boolean
    checkpoint_id?: boolean
    parent_checkpoint_id?: boolean
    type?: boolean
    checkpoint?: boolean
    metadata?: boolean
  }


  export type $checkpointsPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "checkpoints"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      thread_id: string
      checkpoint_ns: string
      checkpoint_id: string
      parent_checkpoint_id: string | null
      type: string | null
      checkpoint: Prisma.JsonValue
      metadata: Prisma.JsonValue
    }, ExtArgs["result"]["checkpoints"]>
    composites: {}
  }

  type checkpointsGetPayload<S extends boolean | null | undefined | checkpointsDefaultArgs> = $Result.GetResult<Prisma.$checkpointsPayload, S>

  type checkpointsCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<checkpointsFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: CheckpointsCountAggregateInputType | true
    }

  export interface checkpointsDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['checkpoints'], meta: { name: 'checkpoints' } }
    /**
     * Find zero or one Checkpoints that matches the filter.
     * @param {checkpointsFindUniqueArgs} args - Arguments to find a Checkpoints
     * @example
     * // Get one Checkpoints
     * const checkpoints = await prisma.checkpoints.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends checkpointsFindUniqueArgs>(args: SelectSubset<T, checkpointsFindUniqueArgs<ExtArgs>>): Prisma__checkpointsClient<$Result.GetResult<Prisma.$checkpointsPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one Checkpoints that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {checkpointsFindUniqueOrThrowArgs} args - Arguments to find a Checkpoints
     * @example
     * // Get one Checkpoints
     * const checkpoints = await prisma.checkpoints.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends checkpointsFindUniqueOrThrowArgs>(args: SelectSubset<T, checkpointsFindUniqueOrThrowArgs<ExtArgs>>): Prisma__checkpointsClient<$Result.GetResult<Prisma.$checkpointsPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first Checkpoints that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {checkpointsFindFirstArgs} args - Arguments to find a Checkpoints
     * @example
     * // Get one Checkpoints
     * const checkpoints = await prisma.checkpoints.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends checkpointsFindFirstArgs>(args?: SelectSubset<T, checkpointsFindFirstArgs<ExtArgs>>): Prisma__checkpointsClient<$Result.GetResult<Prisma.$checkpointsPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first Checkpoints that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {checkpointsFindFirstOrThrowArgs} args - Arguments to find a Checkpoints
     * @example
     * // Get one Checkpoints
     * const checkpoints = await prisma.checkpoints.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends checkpointsFindFirstOrThrowArgs>(args?: SelectSubset<T, checkpointsFindFirstOrThrowArgs<ExtArgs>>): Prisma__checkpointsClient<$Result.GetResult<Prisma.$checkpointsPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more Checkpoints that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {checkpointsFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Checkpoints
     * const checkpoints = await prisma.checkpoints.findMany()
     * 
     * // Get first 10 Checkpoints
     * const checkpoints = await prisma.checkpoints.findMany({ take: 10 })
     * 
     * // Only select the `thread_id`
     * const checkpointsWithThread_idOnly = await prisma.checkpoints.findMany({ select: { thread_id: true } })
     * 
     */
    findMany<T extends checkpointsFindManyArgs>(args?: SelectSubset<T, checkpointsFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$checkpointsPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a Checkpoints.
     * @param {checkpointsCreateArgs} args - Arguments to create a Checkpoints.
     * @example
     * // Create one Checkpoints
     * const Checkpoints = await prisma.checkpoints.create({
     *   data: {
     *     // ... data to create a Checkpoints
     *   }
     * })
     * 
     */
    create<T extends checkpointsCreateArgs>(args: SelectSubset<T, checkpointsCreateArgs<ExtArgs>>): Prisma__checkpointsClient<$Result.GetResult<Prisma.$checkpointsPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many Checkpoints.
     * @param {checkpointsCreateManyArgs} args - Arguments to create many Checkpoints.
     * @example
     * // Create many Checkpoints
     * const checkpoints = await prisma.checkpoints.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends checkpointsCreateManyArgs>(args?: SelectSubset<T, checkpointsCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Checkpoints and returns the data saved in the database.
     * @param {checkpointsCreateManyAndReturnArgs} args - Arguments to create many Checkpoints.
     * @example
     * // Create many Checkpoints
     * const checkpoints = await prisma.checkpoints.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Checkpoints and only return the `thread_id`
     * const checkpointsWithThread_idOnly = await prisma.checkpoints.createManyAndReturn({ 
     *   select: { thread_id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends checkpointsCreateManyAndReturnArgs>(args?: SelectSubset<T, checkpointsCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$checkpointsPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a Checkpoints.
     * @param {checkpointsDeleteArgs} args - Arguments to delete one Checkpoints.
     * @example
     * // Delete one Checkpoints
     * const Checkpoints = await prisma.checkpoints.delete({
     *   where: {
     *     // ... filter to delete one Checkpoints
     *   }
     * })
     * 
     */
    delete<T extends checkpointsDeleteArgs>(args: SelectSubset<T, checkpointsDeleteArgs<ExtArgs>>): Prisma__checkpointsClient<$Result.GetResult<Prisma.$checkpointsPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one Checkpoints.
     * @param {checkpointsUpdateArgs} args - Arguments to update one Checkpoints.
     * @example
     * // Update one Checkpoints
     * const checkpoints = await prisma.checkpoints.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends checkpointsUpdateArgs>(args: SelectSubset<T, checkpointsUpdateArgs<ExtArgs>>): Prisma__checkpointsClient<$Result.GetResult<Prisma.$checkpointsPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more Checkpoints.
     * @param {checkpointsDeleteManyArgs} args - Arguments to filter Checkpoints to delete.
     * @example
     * // Delete a few Checkpoints
     * const { count } = await prisma.checkpoints.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends checkpointsDeleteManyArgs>(args?: SelectSubset<T, checkpointsDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Checkpoints.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {checkpointsUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Checkpoints
     * const checkpoints = await prisma.checkpoints.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends checkpointsUpdateManyArgs>(args: SelectSubset<T, checkpointsUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Checkpoints.
     * @param {checkpointsUpsertArgs} args - Arguments to update or create a Checkpoints.
     * @example
     * // Update or create a Checkpoints
     * const checkpoints = await prisma.checkpoints.upsert({
     *   create: {
     *     // ... data to create a Checkpoints
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Checkpoints we want to update
     *   }
     * })
     */
    upsert<T extends checkpointsUpsertArgs>(args: SelectSubset<T, checkpointsUpsertArgs<ExtArgs>>): Prisma__checkpointsClient<$Result.GetResult<Prisma.$checkpointsPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of Checkpoints.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {checkpointsCountArgs} args - Arguments to filter Checkpoints to count.
     * @example
     * // Count the number of Checkpoints
     * const count = await prisma.checkpoints.count({
     *   where: {
     *     // ... the filter for the Checkpoints we want to count
     *   }
     * })
    **/
    count<T extends checkpointsCountArgs>(
      args?: Subset<T, checkpointsCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], CheckpointsCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Checkpoints.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CheckpointsAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends CheckpointsAggregateArgs>(args: Subset<T, CheckpointsAggregateArgs>): Prisma.PrismaPromise<GetCheckpointsAggregateType<T>>

    /**
     * Group by Checkpoints.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {checkpointsGroupByArgs} args - Group by arguments.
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
      T extends checkpointsGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: checkpointsGroupByArgs['orderBy'] }
        : { orderBy?: checkpointsGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, checkpointsGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCheckpointsGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the checkpoints model
   */
  readonly fields: checkpointsFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for checkpoints.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__checkpointsClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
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
   * Fields of the checkpoints model
   */ 
  interface checkpointsFieldRefs {
    readonly thread_id: FieldRef<"checkpoints", 'String'>
    readonly checkpoint_ns: FieldRef<"checkpoints", 'String'>
    readonly checkpoint_id: FieldRef<"checkpoints", 'String'>
    readonly parent_checkpoint_id: FieldRef<"checkpoints", 'String'>
    readonly type: FieldRef<"checkpoints", 'String'>
    readonly checkpoint: FieldRef<"checkpoints", 'Json'>
    readonly metadata: FieldRef<"checkpoints", 'Json'>
  }
    

  // Custom InputTypes
  /**
   * checkpoints findUnique
   */
  export type checkpointsFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the checkpoints
     */
    select?: checkpointsSelect<ExtArgs> | null
    /**
     * Filter, which checkpoints to fetch.
     */
    where: checkpointsWhereUniqueInput
  }

  /**
   * checkpoints findUniqueOrThrow
   */
  export type checkpointsFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the checkpoints
     */
    select?: checkpointsSelect<ExtArgs> | null
    /**
     * Filter, which checkpoints to fetch.
     */
    where: checkpointsWhereUniqueInput
  }

  /**
   * checkpoints findFirst
   */
  export type checkpointsFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the checkpoints
     */
    select?: checkpointsSelect<ExtArgs> | null
    /**
     * Filter, which checkpoints to fetch.
     */
    where?: checkpointsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of checkpoints to fetch.
     */
    orderBy?: checkpointsOrderByWithRelationInput | checkpointsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for checkpoints.
     */
    cursor?: checkpointsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` checkpoints from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` checkpoints.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of checkpoints.
     */
    distinct?: CheckpointsScalarFieldEnum | CheckpointsScalarFieldEnum[]
  }

  /**
   * checkpoints findFirstOrThrow
   */
  export type checkpointsFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the checkpoints
     */
    select?: checkpointsSelect<ExtArgs> | null
    /**
     * Filter, which checkpoints to fetch.
     */
    where?: checkpointsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of checkpoints to fetch.
     */
    orderBy?: checkpointsOrderByWithRelationInput | checkpointsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for checkpoints.
     */
    cursor?: checkpointsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` checkpoints from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` checkpoints.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of checkpoints.
     */
    distinct?: CheckpointsScalarFieldEnum | CheckpointsScalarFieldEnum[]
  }

  /**
   * checkpoints findMany
   */
  export type checkpointsFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the checkpoints
     */
    select?: checkpointsSelect<ExtArgs> | null
    /**
     * Filter, which checkpoints to fetch.
     */
    where?: checkpointsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of checkpoints to fetch.
     */
    orderBy?: checkpointsOrderByWithRelationInput | checkpointsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing checkpoints.
     */
    cursor?: checkpointsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` checkpoints from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` checkpoints.
     */
    skip?: number
    distinct?: CheckpointsScalarFieldEnum | CheckpointsScalarFieldEnum[]
  }

  /**
   * checkpoints create
   */
  export type checkpointsCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the checkpoints
     */
    select?: checkpointsSelect<ExtArgs> | null
    /**
     * The data needed to create a checkpoints.
     */
    data: XOR<checkpointsCreateInput, checkpointsUncheckedCreateInput>
  }

  /**
   * checkpoints createMany
   */
  export type checkpointsCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many checkpoints.
     */
    data: checkpointsCreateManyInput | checkpointsCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * checkpoints createManyAndReturn
   */
  export type checkpointsCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the checkpoints
     */
    select?: checkpointsSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many checkpoints.
     */
    data: checkpointsCreateManyInput | checkpointsCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * checkpoints update
   */
  export type checkpointsUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the checkpoints
     */
    select?: checkpointsSelect<ExtArgs> | null
    /**
     * The data needed to update a checkpoints.
     */
    data: XOR<checkpointsUpdateInput, checkpointsUncheckedUpdateInput>
    /**
     * Choose, which checkpoints to update.
     */
    where: checkpointsWhereUniqueInput
  }

  /**
   * checkpoints updateMany
   */
  export type checkpointsUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update checkpoints.
     */
    data: XOR<checkpointsUpdateManyMutationInput, checkpointsUncheckedUpdateManyInput>
    /**
     * Filter which checkpoints to update
     */
    where?: checkpointsWhereInput
  }

  /**
   * checkpoints upsert
   */
  export type checkpointsUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the checkpoints
     */
    select?: checkpointsSelect<ExtArgs> | null
    /**
     * The filter to search for the checkpoints to update in case it exists.
     */
    where: checkpointsWhereUniqueInput
    /**
     * In case the checkpoints found by the `where` argument doesn't exist, create a new checkpoints with this data.
     */
    create: XOR<checkpointsCreateInput, checkpointsUncheckedCreateInput>
    /**
     * In case the checkpoints was found with the provided `where` argument, update it with this data.
     */
    update: XOR<checkpointsUpdateInput, checkpointsUncheckedUpdateInput>
  }

  /**
   * checkpoints delete
   */
  export type checkpointsDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the checkpoints
     */
    select?: checkpointsSelect<ExtArgs> | null
    /**
     * Filter which checkpoints to delete.
     */
    where: checkpointsWhereUniqueInput
  }

  /**
   * checkpoints deleteMany
   */
  export type checkpointsDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which checkpoints to delete
     */
    where?: checkpointsWhereInput
  }

  /**
   * checkpoints without action
   */
  export type checkpointsDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the checkpoints
     */
    select?: checkpointsSelect<ExtArgs> | null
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


  export const ProjectScalarFieldEnum: {
    id: 'id',
    name: 'name',
    userId: 'userId',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt',
    threadId: 'threadId',
    latestCheckpointId: 'latestCheckpointId'
  };

  export type ProjectScalarFieldEnum = (typeof ProjectScalarFieldEnum)[keyof typeof ProjectScalarFieldEnum]


  export const UserScalarFieldEnum: {
    id: 'id',
    clerkId: 'clerkId'
  };

  export type UserScalarFieldEnum = (typeof UserScalarFieldEnum)[keyof typeof UserScalarFieldEnum]


  export const FileVersionScalarFieldEnum: {
    id: 'id',
    projectId: 'projectId',
    versionNumber: 'versionNumber',
    s3Path: 's3Path',
    filesManifest: 'filesManifest',
    createdAt: 'createdAt'
  };

  export type FileVersionScalarFieldEnum = (typeof FileVersionScalarFieldEnum)[keyof typeof FileVersionScalarFieldEnum]


  export const ProjectChatMessagesScalarFieldEnum: {
    id: 'id',
    message: 'message',
    role: 'role',
    type: 'type',
    projectId: 'projectId',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type ProjectChatMessagesScalarFieldEnum = (typeof ProjectChatMessagesScalarFieldEnum)[keyof typeof ProjectChatMessagesScalarFieldEnum]


  export const ProjectDBScalarFieldEnum: {
    id: 'id',
    projectId: 'projectId',
    dbProvider: 'dbProvider',
    dbUrl: 'dbUrl',
    isSchemaSynced: 'isSchemaSynced',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type ProjectDBScalarFieldEnum = (typeof ProjectDBScalarFieldEnum)[keyof typeof ProjectDBScalarFieldEnum]


  export const ProjectS3ServiceScalarFieldEnum: {
    id: 'id',
    projectId: 'projectId',
    s3BucketPath: 's3BucketPath',
    lastGoodVersion: 'lastGoodVersion',
    hasInitialSync: 'hasInitialSync',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt',
    latestVersion: 'latestVersion'
  };

  export type ProjectS3ServiceScalarFieldEnum = (typeof ProjectS3ServiceScalarFieldEnum)[keyof typeof ProjectS3ServiceScalarFieldEnum]


  export const ProjectSandboxScalarFieldEnum: {
    id: 'id',
    projectId: 'projectId',
    sandboxId: 'sandboxId',
    sandboxStatus: 'sandboxStatus',
    sandboxCreatedAt: 'sandboxCreatedAt',
    sandboxExpiresAt: 'sandboxExpiresAt',
    sandboxTemplateId: 'sandboxTemplateId',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type ProjectSandboxScalarFieldEnum = (typeof ProjectSandboxScalarFieldEnum)[keyof typeof ProjectSandboxScalarFieldEnum]


  export const Checkpoint_blobsScalarFieldEnum: {
    thread_id: 'thread_id',
    checkpoint_ns: 'checkpoint_ns',
    channel: 'channel',
    version: 'version',
    type: 'type',
    blob: 'blob'
  };

  export type Checkpoint_blobsScalarFieldEnum = (typeof Checkpoint_blobsScalarFieldEnum)[keyof typeof Checkpoint_blobsScalarFieldEnum]


  export const Checkpoint_migrationsScalarFieldEnum: {
    v: 'v'
  };

  export type Checkpoint_migrationsScalarFieldEnum = (typeof Checkpoint_migrationsScalarFieldEnum)[keyof typeof Checkpoint_migrationsScalarFieldEnum]


  export const Checkpoint_writesScalarFieldEnum: {
    thread_id: 'thread_id',
    checkpoint_ns: 'checkpoint_ns',
    checkpoint_id: 'checkpoint_id',
    task_id: 'task_id',
    idx: 'idx',
    channel: 'channel',
    type: 'type',
    blob: 'blob'
  };

  export type Checkpoint_writesScalarFieldEnum = (typeof Checkpoint_writesScalarFieldEnum)[keyof typeof Checkpoint_writesScalarFieldEnum]


  export const CheckpointsScalarFieldEnum: {
    thread_id: 'thread_id',
    checkpoint_ns: 'checkpoint_ns',
    checkpoint_id: 'checkpoint_id',
    parent_checkpoint_id: 'parent_checkpoint_id',
    type: 'type',
    checkpoint: 'checkpoint',
    metadata: 'metadata'
  };

  export type CheckpointsScalarFieldEnum = (typeof CheckpointsScalarFieldEnum)[keyof typeof CheckpointsScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const NullableJsonNullValueInput: {
    DbNull: typeof DbNull,
    JsonNull: typeof JsonNull
  };

  export type NullableJsonNullValueInput = (typeof NullableJsonNullValueInput)[keyof typeof NullableJsonNullValueInput]


  export const JsonNullValueInput: {
    JsonNull: typeof JsonNull
  };

  export type JsonNullValueInput = (typeof JsonNullValueInput)[keyof typeof JsonNullValueInput]


  export const QueryMode: {
    default: 'default',
    insensitive: 'insensitive'
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  export const JsonNullValueFilter: {
    DbNull: typeof DbNull,
    JsonNull: typeof JsonNull,
    AnyNull: typeof AnyNull
  };

  export type JsonNullValueFilter = (typeof JsonNullValueFilter)[keyof typeof JsonNullValueFilter]


  /**
   * Field references 
   */


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'String[]'
   */
  export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'Json'
   */
  export type JsonFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Json'>
    


  /**
   * Reference to a field of type 'MessageRole'
   */
  export type EnumMessageRoleFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'MessageRole'>
    


  /**
   * Reference to a field of type 'MessageRole[]'
   */
  export type ListEnumMessageRoleFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'MessageRole[]'>
    


  /**
   * Reference to a field of type 'MessageType'
   */
  export type EnumMessageTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'MessageType'>
    


  /**
   * Reference to a field of type 'MessageType[]'
   */
  export type ListEnumMessageTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'MessageType[]'>
    


  /**
   * Reference to a field of type 'Boolean'
   */
  export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>
    


  /**
   * Reference to a field of type 'SandboxStatus'
   */
  export type EnumSandboxStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'SandboxStatus'>
    


  /**
   * Reference to a field of type 'SandboxStatus[]'
   */
  export type ListEnumSandboxStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'SandboxStatus[]'>
    


  /**
   * Reference to a field of type 'Bytes'
   */
  export type BytesFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Bytes'>
    


  /**
   * Reference to a field of type 'Bytes[]'
   */
  export type ListBytesFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Bytes[]'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Float[]'
   */
  export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>
    
  /**
   * Deep Input Types
   */


  export type ProjectWhereInput = {
    AND?: ProjectWhereInput | ProjectWhereInput[]
    OR?: ProjectWhereInput[]
    NOT?: ProjectWhereInput | ProjectWhereInput[]
    id?: StringFilter<"Project"> | string
    name?: StringFilter<"Project"> | string
    userId?: StringFilter<"Project"> | string
    createdAt?: DateTimeFilter<"Project"> | Date | string
    updatedAt?: DateTimeFilter<"Project"> | Date | string
    threadId?: StringNullableFilter<"Project"> | string | null
    latestCheckpointId?: StringNullableFilter<"Project"> | string | null
    fileVersions?: FileVersionListRelationFilter
    user?: XOR<UserRelationFilter, UserWhereInput>
    ProjectChatMessages?: ProjectChatMessagesListRelationFilter
    ProjectDB?: XOR<ProjectDBNullableRelationFilter, ProjectDBWhereInput> | null
    ProjectS3Service?: XOR<ProjectS3ServiceNullableRelationFilter, ProjectS3ServiceWhereInput> | null
    ProjectSandbox?: XOR<ProjectSandboxNullableRelationFilter, ProjectSandboxWhereInput> | null
  }

  export type ProjectOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    userId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    threadId?: SortOrderInput | SortOrder
    latestCheckpointId?: SortOrderInput | SortOrder
    fileVersions?: FileVersionOrderByRelationAggregateInput
    user?: UserOrderByWithRelationInput
    ProjectChatMessages?: ProjectChatMessagesOrderByRelationAggregateInput
    ProjectDB?: ProjectDBOrderByWithRelationInput
    ProjectS3Service?: ProjectS3ServiceOrderByWithRelationInput
    ProjectSandbox?: ProjectSandboxOrderByWithRelationInput
  }

  export type ProjectWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    threadId?: string
    AND?: ProjectWhereInput | ProjectWhereInput[]
    OR?: ProjectWhereInput[]
    NOT?: ProjectWhereInput | ProjectWhereInput[]
    name?: StringFilter<"Project"> | string
    userId?: StringFilter<"Project"> | string
    createdAt?: DateTimeFilter<"Project"> | Date | string
    updatedAt?: DateTimeFilter<"Project"> | Date | string
    latestCheckpointId?: StringNullableFilter<"Project"> | string | null
    fileVersions?: FileVersionListRelationFilter
    user?: XOR<UserRelationFilter, UserWhereInput>
    ProjectChatMessages?: ProjectChatMessagesListRelationFilter
    ProjectDB?: XOR<ProjectDBNullableRelationFilter, ProjectDBWhereInput> | null
    ProjectS3Service?: XOR<ProjectS3ServiceNullableRelationFilter, ProjectS3ServiceWhereInput> | null
    ProjectSandbox?: XOR<ProjectSandboxNullableRelationFilter, ProjectSandboxWhereInput> | null
  }, "id" | "threadId">

  export type ProjectOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    userId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    threadId?: SortOrderInput | SortOrder
    latestCheckpointId?: SortOrderInput | SortOrder
    _count?: ProjectCountOrderByAggregateInput
    _max?: ProjectMaxOrderByAggregateInput
    _min?: ProjectMinOrderByAggregateInput
  }

  export type ProjectScalarWhereWithAggregatesInput = {
    AND?: ProjectScalarWhereWithAggregatesInput | ProjectScalarWhereWithAggregatesInput[]
    OR?: ProjectScalarWhereWithAggregatesInput[]
    NOT?: ProjectScalarWhereWithAggregatesInput | ProjectScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Project"> | string
    name?: StringWithAggregatesFilter<"Project"> | string
    userId?: StringWithAggregatesFilter<"Project"> | string
    createdAt?: DateTimeWithAggregatesFilter<"Project"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Project"> | Date | string
    threadId?: StringNullableWithAggregatesFilter<"Project"> | string | null
    latestCheckpointId?: StringNullableWithAggregatesFilter<"Project"> | string | null
  }

  export type UserWhereInput = {
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    id?: StringFilter<"User"> | string
    clerkId?: StringFilter<"User"> | string
    projects?: ProjectListRelationFilter
  }

  export type UserOrderByWithRelationInput = {
    id?: SortOrder
    clerkId?: SortOrder
    projects?: ProjectOrderByRelationAggregateInput
  }

  export type UserWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    clerkId?: string
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    projects?: ProjectListRelationFilter
  }, "id" | "clerkId">

  export type UserOrderByWithAggregationInput = {
    id?: SortOrder
    clerkId?: SortOrder
    _count?: UserCountOrderByAggregateInput
    _max?: UserMaxOrderByAggregateInput
    _min?: UserMinOrderByAggregateInput
  }

  export type UserScalarWhereWithAggregatesInput = {
    AND?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    OR?: UserScalarWhereWithAggregatesInput[]
    NOT?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"User"> | string
    clerkId?: StringWithAggregatesFilter<"User"> | string
  }

  export type FileVersionWhereInput = {
    AND?: FileVersionWhereInput | FileVersionWhereInput[]
    OR?: FileVersionWhereInput[]
    NOT?: FileVersionWhereInput | FileVersionWhereInput[]
    id?: StringFilter<"FileVersion"> | string
    projectId?: StringFilter<"FileVersion"> | string
    versionNumber?: IntFilter<"FileVersion"> | number
    s3Path?: StringFilter<"FileVersion"> | string
    filesManifest?: JsonNullableFilter<"FileVersion">
    createdAt?: DateTimeFilter<"FileVersion"> | Date | string
    project?: XOR<ProjectRelationFilter, ProjectWhereInput>
  }

  export type FileVersionOrderByWithRelationInput = {
    id?: SortOrder
    projectId?: SortOrder
    versionNumber?: SortOrder
    s3Path?: SortOrder
    filesManifest?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    project?: ProjectOrderByWithRelationInput
  }

  export type FileVersionWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: FileVersionWhereInput | FileVersionWhereInput[]
    OR?: FileVersionWhereInput[]
    NOT?: FileVersionWhereInput | FileVersionWhereInput[]
    projectId?: StringFilter<"FileVersion"> | string
    versionNumber?: IntFilter<"FileVersion"> | number
    s3Path?: StringFilter<"FileVersion"> | string
    filesManifest?: JsonNullableFilter<"FileVersion">
    createdAt?: DateTimeFilter<"FileVersion"> | Date | string
    project?: XOR<ProjectRelationFilter, ProjectWhereInput>
  }, "id">

  export type FileVersionOrderByWithAggregationInput = {
    id?: SortOrder
    projectId?: SortOrder
    versionNumber?: SortOrder
    s3Path?: SortOrder
    filesManifest?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    _count?: FileVersionCountOrderByAggregateInput
    _avg?: FileVersionAvgOrderByAggregateInput
    _max?: FileVersionMaxOrderByAggregateInput
    _min?: FileVersionMinOrderByAggregateInput
    _sum?: FileVersionSumOrderByAggregateInput
  }

  export type FileVersionScalarWhereWithAggregatesInput = {
    AND?: FileVersionScalarWhereWithAggregatesInput | FileVersionScalarWhereWithAggregatesInput[]
    OR?: FileVersionScalarWhereWithAggregatesInput[]
    NOT?: FileVersionScalarWhereWithAggregatesInput | FileVersionScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"FileVersion"> | string
    projectId?: StringWithAggregatesFilter<"FileVersion"> | string
    versionNumber?: IntWithAggregatesFilter<"FileVersion"> | number
    s3Path?: StringWithAggregatesFilter<"FileVersion"> | string
    filesManifest?: JsonNullableWithAggregatesFilter<"FileVersion">
    createdAt?: DateTimeWithAggregatesFilter<"FileVersion"> | Date | string
  }

  export type ProjectChatMessagesWhereInput = {
    AND?: ProjectChatMessagesWhereInput | ProjectChatMessagesWhereInput[]
    OR?: ProjectChatMessagesWhereInput[]
    NOT?: ProjectChatMessagesWhereInput | ProjectChatMessagesWhereInput[]
    id?: StringFilter<"ProjectChatMessages"> | string
    message?: StringFilter<"ProjectChatMessages"> | string
    role?: EnumMessageRoleFilter<"ProjectChatMessages"> | $Enums.MessageRole
    type?: EnumMessageTypeFilter<"ProjectChatMessages"> | $Enums.MessageType
    projectId?: StringFilter<"ProjectChatMessages"> | string
    createdAt?: DateTimeFilter<"ProjectChatMessages"> | Date | string
    updatedAt?: DateTimeFilter<"ProjectChatMessages"> | Date | string
    Project?: XOR<ProjectRelationFilter, ProjectWhereInput>
  }

  export type ProjectChatMessagesOrderByWithRelationInput = {
    id?: SortOrder
    message?: SortOrder
    role?: SortOrder
    type?: SortOrder
    projectId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    Project?: ProjectOrderByWithRelationInput
  }

  export type ProjectChatMessagesWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: ProjectChatMessagesWhereInput | ProjectChatMessagesWhereInput[]
    OR?: ProjectChatMessagesWhereInput[]
    NOT?: ProjectChatMessagesWhereInput | ProjectChatMessagesWhereInput[]
    message?: StringFilter<"ProjectChatMessages"> | string
    role?: EnumMessageRoleFilter<"ProjectChatMessages"> | $Enums.MessageRole
    type?: EnumMessageTypeFilter<"ProjectChatMessages"> | $Enums.MessageType
    projectId?: StringFilter<"ProjectChatMessages"> | string
    createdAt?: DateTimeFilter<"ProjectChatMessages"> | Date | string
    updatedAt?: DateTimeFilter<"ProjectChatMessages"> | Date | string
    Project?: XOR<ProjectRelationFilter, ProjectWhereInput>
  }, "id">

  export type ProjectChatMessagesOrderByWithAggregationInput = {
    id?: SortOrder
    message?: SortOrder
    role?: SortOrder
    type?: SortOrder
    projectId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: ProjectChatMessagesCountOrderByAggregateInput
    _max?: ProjectChatMessagesMaxOrderByAggregateInput
    _min?: ProjectChatMessagesMinOrderByAggregateInput
  }

  export type ProjectChatMessagesScalarWhereWithAggregatesInput = {
    AND?: ProjectChatMessagesScalarWhereWithAggregatesInput | ProjectChatMessagesScalarWhereWithAggregatesInput[]
    OR?: ProjectChatMessagesScalarWhereWithAggregatesInput[]
    NOT?: ProjectChatMessagesScalarWhereWithAggregatesInput | ProjectChatMessagesScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"ProjectChatMessages"> | string
    message?: StringWithAggregatesFilter<"ProjectChatMessages"> | string
    role?: EnumMessageRoleWithAggregatesFilter<"ProjectChatMessages"> | $Enums.MessageRole
    type?: EnumMessageTypeWithAggregatesFilter<"ProjectChatMessages"> | $Enums.MessageType
    projectId?: StringWithAggregatesFilter<"ProjectChatMessages"> | string
    createdAt?: DateTimeWithAggregatesFilter<"ProjectChatMessages"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"ProjectChatMessages"> | Date | string
  }

  export type ProjectDBWhereInput = {
    AND?: ProjectDBWhereInput | ProjectDBWhereInput[]
    OR?: ProjectDBWhereInput[]
    NOT?: ProjectDBWhereInput | ProjectDBWhereInput[]
    id?: StringFilter<"ProjectDB"> | string
    projectId?: StringFilter<"ProjectDB"> | string
    dbProvider?: StringFilter<"ProjectDB"> | string
    dbUrl?: StringFilter<"ProjectDB"> | string
    isSchemaSynced?: BoolFilter<"ProjectDB"> | boolean
    createdAt?: DateTimeFilter<"ProjectDB"> | Date | string
    updatedAt?: DateTimeFilter<"ProjectDB"> | Date | string
    Project?: XOR<ProjectRelationFilter, ProjectWhereInput>
  }

  export type ProjectDBOrderByWithRelationInput = {
    id?: SortOrder
    projectId?: SortOrder
    dbProvider?: SortOrder
    dbUrl?: SortOrder
    isSchemaSynced?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    Project?: ProjectOrderByWithRelationInput
  }

  export type ProjectDBWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    projectId?: string
    AND?: ProjectDBWhereInput | ProjectDBWhereInput[]
    OR?: ProjectDBWhereInput[]
    NOT?: ProjectDBWhereInput | ProjectDBWhereInput[]
    dbProvider?: StringFilter<"ProjectDB"> | string
    dbUrl?: StringFilter<"ProjectDB"> | string
    isSchemaSynced?: BoolFilter<"ProjectDB"> | boolean
    createdAt?: DateTimeFilter<"ProjectDB"> | Date | string
    updatedAt?: DateTimeFilter<"ProjectDB"> | Date | string
    Project?: XOR<ProjectRelationFilter, ProjectWhereInput>
  }, "id" | "projectId">

  export type ProjectDBOrderByWithAggregationInput = {
    id?: SortOrder
    projectId?: SortOrder
    dbProvider?: SortOrder
    dbUrl?: SortOrder
    isSchemaSynced?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: ProjectDBCountOrderByAggregateInput
    _max?: ProjectDBMaxOrderByAggregateInput
    _min?: ProjectDBMinOrderByAggregateInput
  }

  export type ProjectDBScalarWhereWithAggregatesInput = {
    AND?: ProjectDBScalarWhereWithAggregatesInput | ProjectDBScalarWhereWithAggregatesInput[]
    OR?: ProjectDBScalarWhereWithAggregatesInput[]
    NOT?: ProjectDBScalarWhereWithAggregatesInput | ProjectDBScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"ProjectDB"> | string
    projectId?: StringWithAggregatesFilter<"ProjectDB"> | string
    dbProvider?: StringWithAggregatesFilter<"ProjectDB"> | string
    dbUrl?: StringWithAggregatesFilter<"ProjectDB"> | string
    isSchemaSynced?: BoolWithAggregatesFilter<"ProjectDB"> | boolean
    createdAt?: DateTimeWithAggregatesFilter<"ProjectDB"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"ProjectDB"> | Date | string
  }

  export type ProjectS3ServiceWhereInput = {
    AND?: ProjectS3ServiceWhereInput | ProjectS3ServiceWhereInput[]
    OR?: ProjectS3ServiceWhereInput[]
    NOT?: ProjectS3ServiceWhereInput | ProjectS3ServiceWhereInput[]
    id?: StringFilter<"ProjectS3Service"> | string
    projectId?: StringFilter<"ProjectS3Service"> | string
    s3BucketPath?: StringFilter<"ProjectS3Service"> | string
    lastGoodVersion?: IntFilter<"ProjectS3Service"> | number
    hasInitialSync?: BoolFilter<"ProjectS3Service"> | boolean
    createdAt?: DateTimeFilter<"ProjectS3Service"> | Date | string
    updatedAt?: DateTimeFilter<"ProjectS3Service"> | Date | string
    latestVersion?: IntFilter<"ProjectS3Service"> | number
    Project?: XOR<ProjectRelationFilter, ProjectWhereInput>
  }

  export type ProjectS3ServiceOrderByWithRelationInput = {
    id?: SortOrder
    projectId?: SortOrder
    s3BucketPath?: SortOrder
    lastGoodVersion?: SortOrder
    hasInitialSync?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    latestVersion?: SortOrder
    Project?: ProjectOrderByWithRelationInput
  }

  export type ProjectS3ServiceWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    projectId?: string
    AND?: ProjectS3ServiceWhereInput | ProjectS3ServiceWhereInput[]
    OR?: ProjectS3ServiceWhereInput[]
    NOT?: ProjectS3ServiceWhereInput | ProjectS3ServiceWhereInput[]
    s3BucketPath?: StringFilter<"ProjectS3Service"> | string
    lastGoodVersion?: IntFilter<"ProjectS3Service"> | number
    hasInitialSync?: BoolFilter<"ProjectS3Service"> | boolean
    createdAt?: DateTimeFilter<"ProjectS3Service"> | Date | string
    updatedAt?: DateTimeFilter<"ProjectS3Service"> | Date | string
    latestVersion?: IntFilter<"ProjectS3Service"> | number
    Project?: XOR<ProjectRelationFilter, ProjectWhereInput>
  }, "id" | "projectId">

  export type ProjectS3ServiceOrderByWithAggregationInput = {
    id?: SortOrder
    projectId?: SortOrder
    s3BucketPath?: SortOrder
    lastGoodVersion?: SortOrder
    hasInitialSync?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    latestVersion?: SortOrder
    _count?: ProjectS3ServiceCountOrderByAggregateInput
    _avg?: ProjectS3ServiceAvgOrderByAggregateInput
    _max?: ProjectS3ServiceMaxOrderByAggregateInput
    _min?: ProjectS3ServiceMinOrderByAggregateInput
    _sum?: ProjectS3ServiceSumOrderByAggregateInput
  }

  export type ProjectS3ServiceScalarWhereWithAggregatesInput = {
    AND?: ProjectS3ServiceScalarWhereWithAggregatesInput | ProjectS3ServiceScalarWhereWithAggregatesInput[]
    OR?: ProjectS3ServiceScalarWhereWithAggregatesInput[]
    NOT?: ProjectS3ServiceScalarWhereWithAggregatesInput | ProjectS3ServiceScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"ProjectS3Service"> | string
    projectId?: StringWithAggregatesFilter<"ProjectS3Service"> | string
    s3BucketPath?: StringWithAggregatesFilter<"ProjectS3Service"> | string
    lastGoodVersion?: IntWithAggregatesFilter<"ProjectS3Service"> | number
    hasInitialSync?: BoolWithAggregatesFilter<"ProjectS3Service"> | boolean
    createdAt?: DateTimeWithAggregatesFilter<"ProjectS3Service"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"ProjectS3Service"> | Date | string
    latestVersion?: IntWithAggregatesFilter<"ProjectS3Service"> | number
  }

  export type ProjectSandboxWhereInput = {
    AND?: ProjectSandboxWhereInput | ProjectSandboxWhereInput[]
    OR?: ProjectSandboxWhereInput[]
    NOT?: ProjectSandboxWhereInput | ProjectSandboxWhereInput[]
    id?: StringFilter<"ProjectSandbox"> | string
    projectId?: StringFilter<"ProjectSandbox"> | string
    sandboxId?: StringFilter<"ProjectSandbox"> | string
    sandboxStatus?: EnumSandboxStatusFilter<"ProjectSandbox"> | $Enums.SandboxStatus
    sandboxCreatedAt?: DateTimeNullableFilter<"ProjectSandbox"> | Date | string | null
    sandboxExpiresAt?: DateTimeNullableFilter<"ProjectSandbox"> | Date | string | null
    sandboxTemplateId?: StringFilter<"ProjectSandbox"> | string
    createdAt?: DateTimeFilter<"ProjectSandbox"> | Date | string
    updatedAt?: DateTimeFilter<"ProjectSandbox"> | Date | string
    Project?: XOR<ProjectRelationFilter, ProjectWhereInput>
  }

  export type ProjectSandboxOrderByWithRelationInput = {
    id?: SortOrder
    projectId?: SortOrder
    sandboxId?: SortOrder
    sandboxStatus?: SortOrder
    sandboxCreatedAt?: SortOrderInput | SortOrder
    sandboxExpiresAt?: SortOrderInput | SortOrder
    sandboxTemplateId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    Project?: ProjectOrderByWithRelationInput
  }

  export type ProjectSandboxWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    projectId?: string
    AND?: ProjectSandboxWhereInput | ProjectSandboxWhereInput[]
    OR?: ProjectSandboxWhereInput[]
    NOT?: ProjectSandboxWhereInput | ProjectSandboxWhereInput[]
    sandboxId?: StringFilter<"ProjectSandbox"> | string
    sandboxStatus?: EnumSandboxStatusFilter<"ProjectSandbox"> | $Enums.SandboxStatus
    sandboxCreatedAt?: DateTimeNullableFilter<"ProjectSandbox"> | Date | string | null
    sandboxExpiresAt?: DateTimeNullableFilter<"ProjectSandbox"> | Date | string | null
    sandboxTemplateId?: StringFilter<"ProjectSandbox"> | string
    createdAt?: DateTimeFilter<"ProjectSandbox"> | Date | string
    updatedAt?: DateTimeFilter<"ProjectSandbox"> | Date | string
    Project?: XOR<ProjectRelationFilter, ProjectWhereInput>
  }, "id" | "projectId">

  export type ProjectSandboxOrderByWithAggregationInput = {
    id?: SortOrder
    projectId?: SortOrder
    sandboxId?: SortOrder
    sandboxStatus?: SortOrder
    sandboxCreatedAt?: SortOrderInput | SortOrder
    sandboxExpiresAt?: SortOrderInput | SortOrder
    sandboxTemplateId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: ProjectSandboxCountOrderByAggregateInput
    _max?: ProjectSandboxMaxOrderByAggregateInput
    _min?: ProjectSandboxMinOrderByAggregateInput
  }

  export type ProjectSandboxScalarWhereWithAggregatesInput = {
    AND?: ProjectSandboxScalarWhereWithAggregatesInput | ProjectSandboxScalarWhereWithAggregatesInput[]
    OR?: ProjectSandboxScalarWhereWithAggregatesInput[]
    NOT?: ProjectSandboxScalarWhereWithAggregatesInput | ProjectSandboxScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"ProjectSandbox"> | string
    projectId?: StringWithAggregatesFilter<"ProjectSandbox"> | string
    sandboxId?: StringWithAggregatesFilter<"ProjectSandbox"> | string
    sandboxStatus?: EnumSandboxStatusWithAggregatesFilter<"ProjectSandbox"> | $Enums.SandboxStatus
    sandboxCreatedAt?: DateTimeNullableWithAggregatesFilter<"ProjectSandbox"> | Date | string | null
    sandboxExpiresAt?: DateTimeNullableWithAggregatesFilter<"ProjectSandbox"> | Date | string | null
    sandboxTemplateId?: StringWithAggregatesFilter<"ProjectSandbox"> | string
    createdAt?: DateTimeWithAggregatesFilter<"ProjectSandbox"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"ProjectSandbox"> | Date | string
  }

  export type checkpoint_blobsWhereInput = {
    AND?: checkpoint_blobsWhereInput | checkpoint_blobsWhereInput[]
    OR?: checkpoint_blobsWhereInput[]
    NOT?: checkpoint_blobsWhereInput | checkpoint_blobsWhereInput[]
    thread_id?: StringFilter<"checkpoint_blobs"> | string
    checkpoint_ns?: StringFilter<"checkpoint_blobs"> | string
    channel?: StringFilter<"checkpoint_blobs"> | string
    version?: StringFilter<"checkpoint_blobs"> | string
    type?: StringFilter<"checkpoint_blobs"> | string
    blob?: BytesNullableFilter<"checkpoint_blobs"> | Buffer | null
  }

  export type checkpoint_blobsOrderByWithRelationInput = {
    thread_id?: SortOrder
    checkpoint_ns?: SortOrder
    channel?: SortOrder
    version?: SortOrder
    type?: SortOrder
    blob?: SortOrderInput | SortOrder
  }

  export type checkpoint_blobsWhereUniqueInput = Prisma.AtLeast<{
    thread_id_checkpoint_ns_channel_version?: checkpoint_blobsThread_idCheckpoint_nsChannelVersionCompoundUniqueInput
    AND?: checkpoint_blobsWhereInput | checkpoint_blobsWhereInput[]
    OR?: checkpoint_blobsWhereInput[]
    NOT?: checkpoint_blobsWhereInput | checkpoint_blobsWhereInput[]
    thread_id?: StringFilter<"checkpoint_blobs"> | string
    checkpoint_ns?: StringFilter<"checkpoint_blobs"> | string
    channel?: StringFilter<"checkpoint_blobs"> | string
    version?: StringFilter<"checkpoint_blobs"> | string
    type?: StringFilter<"checkpoint_blobs"> | string
    blob?: BytesNullableFilter<"checkpoint_blobs"> | Buffer | null
  }, "thread_id_checkpoint_ns_channel_version">

  export type checkpoint_blobsOrderByWithAggregationInput = {
    thread_id?: SortOrder
    checkpoint_ns?: SortOrder
    channel?: SortOrder
    version?: SortOrder
    type?: SortOrder
    blob?: SortOrderInput | SortOrder
    _count?: checkpoint_blobsCountOrderByAggregateInput
    _max?: checkpoint_blobsMaxOrderByAggregateInput
    _min?: checkpoint_blobsMinOrderByAggregateInput
  }

  export type checkpoint_blobsScalarWhereWithAggregatesInput = {
    AND?: checkpoint_blobsScalarWhereWithAggregatesInput | checkpoint_blobsScalarWhereWithAggregatesInput[]
    OR?: checkpoint_blobsScalarWhereWithAggregatesInput[]
    NOT?: checkpoint_blobsScalarWhereWithAggregatesInput | checkpoint_blobsScalarWhereWithAggregatesInput[]
    thread_id?: StringWithAggregatesFilter<"checkpoint_blobs"> | string
    checkpoint_ns?: StringWithAggregatesFilter<"checkpoint_blobs"> | string
    channel?: StringWithAggregatesFilter<"checkpoint_blobs"> | string
    version?: StringWithAggregatesFilter<"checkpoint_blobs"> | string
    type?: StringWithAggregatesFilter<"checkpoint_blobs"> | string
    blob?: BytesNullableWithAggregatesFilter<"checkpoint_blobs"> | Buffer | null
  }

  export type checkpoint_migrationsWhereInput = {
    AND?: checkpoint_migrationsWhereInput | checkpoint_migrationsWhereInput[]
    OR?: checkpoint_migrationsWhereInput[]
    NOT?: checkpoint_migrationsWhereInput | checkpoint_migrationsWhereInput[]
    v?: IntFilter<"checkpoint_migrations"> | number
  }

  export type checkpoint_migrationsOrderByWithRelationInput = {
    v?: SortOrder
  }

  export type checkpoint_migrationsWhereUniqueInput = Prisma.AtLeast<{
    v?: number
    AND?: checkpoint_migrationsWhereInput | checkpoint_migrationsWhereInput[]
    OR?: checkpoint_migrationsWhereInput[]
    NOT?: checkpoint_migrationsWhereInput | checkpoint_migrationsWhereInput[]
  }, "v">

  export type checkpoint_migrationsOrderByWithAggregationInput = {
    v?: SortOrder
    _count?: checkpoint_migrationsCountOrderByAggregateInput
    _avg?: checkpoint_migrationsAvgOrderByAggregateInput
    _max?: checkpoint_migrationsMaxOrderByAggregateInput
    _min?: checkpoint_migrationsMinOrderByAggregateInput
    _sum?: checkpoint_migrationsSumOrderByAggregateInput
  }

  export type checkpoint_migrationsScalarWhereWithAggregatesInput = {
    AND?: checkpoint_migrationsScalarWhereWithAggregatesInput | checkpoint_migrationsScalarWhereWithAggregatesInput[]
    OR?: checkpoint_migrationsScalarWhereWithAggregatesInput[]
    NOT?: checkpoint_migrationsScalarWhereWithAggregatesInput | checkpoint_migrationsScalarWhereWithAggregatesInput[]
    v?: IntWithAggregatesFilter<"checkpoint_migrations"> | number
  }

  export type checkpoint_writesWhereInput = {
    AND?: checkpoint_writesWhereInput | checkpoint_writesWhereInput[]
    OR?: checkpoint_writesWhereInput[]
    NOT?: checkpoint_writesWhereInput | checkpoint_writesWhereInput[]
    thread_id?: StringFilter<"checkpoint_writes"> | string
    checkpoint_ns?: StringFilter<"checkpoint_writes"> | string
    checkpoint_id?: StringFilter<"checkpoint_writes"> | string
    task_id?: StringFilter<"checkpoint_writes"> | string
    idx?: IntFilter<"checkpoint_writes"> | number
    channel?: StringFilter<"checkpoint_writes"> | string
    type?: StringNullableFilter<"checkpoint_writes"> | string | null
    blob?: BytesFilter<"checkpoint_writes"> | Buffer
  }

  export type checkpoint_writesOrderByWithRelationInput = {
    thread_id?: SortOrder
    checkpoint_ns?: SortOrder
    checkpoint_id?: SortOrder
    task_id?: SortOrder
    idx?: SortOrder
    channel?: SortOrder
    type?: SortOrderInput | SortOrder
    blob?: SortOrder
  }

  export type checkpoint_writesWhereUniqueInput = Prisma.AtLeast<{
    thread_id_checkpoint_ns_checkpoint_id_task_id_idx?: checkpoint_writesThread_idCheckpoint_nsCheckpoint_idTask_idIdxCompoundUniqueInput
    AND?: checkpoint_writesWhereInput | checkpoint_writesWhereInput[]
    OR?: checkpoint_writesWhereInput[]
    NOT?: checkpoint_writesWhereInput | checkpoint_writesWhereInput[]
    thread_id?: StringFilter<"checkpoint_writes"> | string
    checkpoint_ns?: StringFilter<"checkpoint_writes"> | string
    checkpoint_id?: StringFilter<"checkpoint_writes"> | string
    task_id?: StringFilter<"checkpoint_writes"> | string
    idx?: IntFilter<"checkpoint_writes"> | number
    channel?: StringFilter<"checkpoint_writes"> | string
    type?: StringNullableFilter<"checkpoint_writes"> | string | null
    blob?: BytesFilter<"checkpoint_writes"> | Buffer
  }, "thread_id_checkpoint_ns_checkpoint_id_task_id_idx">

  export type checkpoint_writesOrderByWithAggregationInput = {
    thread_id?: SortOrder
    checkpoint_ns?: SortOrder
    checkpoint_id?: SortOrder
    task_id?: SortOrder
    idx?: SortOrder
    channel?: SortOrder
    type?: SortOrderInput | SortOrder
    blob?: SortOrder
    _count?: checkpoint_writesCountOrderByAggregateInput
    _avg?: checkpoint_writesAvgOrderByAggregateInput
    _max?: checkpoint_writesMaxOrderByAggregateInput
    _min?: checkpoint_writesMinOrderByAggregateInput
    _sum?: checkpoint_writesSumOrderByAggregateInput
  }

  export type checkpoint_writesScalarWhereWithAggregatesInput = {
    AND?: checkpoint_writesScalarWhereWithAggregatesInput | checkpoint_writesScalarWhereWithAggregatesInput[]
    OR?: checkpoint_writesScalarWhereWithAggregatesInput[]
    NOT?: checkpoint_writesScalarWhereWithAggregatesInput | checkpoint_writesScalarWhereWithAggregatesInput[]
    thread_id?: StringWithAggregatesFilter<"checkpoint_writes"> | string
    checkpoint_ns?: StringWithAggregatesFilter<"checkpoint_writes"> | string
    checkpoint_id?: StringWithAggregatesFilter<"checkpoint_writes"> | string
    task_id?: StringWithAggregatesFilter<"checkpoint_writes"> | string
    idx?: IntWithAggregatesFilter<"checkpoint_writes"> | number
    channel?: StringWithAggregatesFilter<"checkpoint_writes"> | string
    type?: StringNullableWithAggregatesFilter<"checkpoint_writes"> | string | null
    blob?: BytesWithAggregatesFilter<"checkpoint_writes"> | Buffer
  }

  export type checkpointsWhereInput = {
    AND?: checkpointsWhereInput | checkpointsWhereInput[]
    OR?: checkpointsWhereInput[]
    NOT?: checkpointsWhereInput | checkpointsWhereInput[]
    thread_id?: StringFilter<"checkpoints"> | string
    checkpoint_ns?: StringFilter<"checkpoints"> | string
    checkpoint_id?: StringFilter<"checkpoints"> | string
    parent_checkpoint_id?: StringNullableFilter<"checkpoints"> | string | null
    type?: StringNullableFilter<"checkpoints"> | string | null
    checkpoint?: JsonFilter<"checkpoints">
    metadata?: JsonFilter<"checkpoints">
  }

  export type checkpointsOrderByWithRelationInput = {
    thread_id?: SortOrder
    checkpoint_ns?: SortOrder
    checkpoint_id?: SortOrder
    parent_checkpoint_id?: SortOrderInput | SortOrder
    type?: SortOrderInput | SortOrder
    checkpoint?: SortOrder
    metadata?: SortOrder
  }

  export type checkpointsWhereUniqueInput = Prisma.AtLeast<{
    thread_id_checkpoint_ns_checkpoint_id?: checkpointsThread_idCheckpoint_nsCheckpoint_idCompoundUniqueInput
    AND?: checkpointsWhereInput | checkpointsWhereInput[]
    OR?: checkpointsWhereInput[]
    NOT?: checkpointsWhereInput | checkpointsWhereInput[]
    thread_id?: StringFilter<"checkpoints"> | string
    checkpoint_ns?: StringFilter<"checkpoints"> | string
    checkpoint_id?: StringFilter<"checkpoints"> | string
    parent_checkpoint_id?: StringNullableFilter<"checkpoints"> | string | null
    type?: StringNullableFilter<"checkpoints"> | string | null
    checkpoint?: JsonFilter<"checkpoints">
    metadata?: JsonFilter<"checkpoints">
  }, "thread_id_checkpoint_ns_checkpoint_id">

  export type checkpointsOrderByWithAggregationInput = {
    thread_id?: SortOrder
    checkpoint_ns?: SortOrder
    checkpoint_id?: SortOrder
    parent_checkpoint_id?: SortOrderInput | SortOrder
    type?: SortOrderInput | SortOrder
    checkpoint?: SortOrder
    metadata?: SortOrder
    _count?: checkpointsCountOrderByAggregateInput
    _max?: checkpointsMaxOrderByAggregateInput
    _min?: checkpointsMinOrderByAggregateInput
  }

  export type checkpointsScalarWhereWithAggregatesInput = {
    AND?: checkpointsScalarWhereWithAggregatesInput | checkpointsScalarWhereWithAggregatesInput[]
    OR?: checkpointsScalarWhereWithAggregatesInput[]
    NOT?: checkpointsScalarWhereWithAggregatesInput | checkpointsScalarWhereWithAggregatesInput[]
    thread_id?: StringWithAggregatesFilter<"checkpoints"> | string
    checkpoint_ns?: StringWithAggregatesFilter<"checkpoints"> | string
    checkpoint_id?: StringWithAggregatesFilter<"checkpoints"> | string
    parent_checkpoint_id?: StringNullableWithAggregatesFilter<"checkpoints"> | string | null
    type?: StringNullableWithAggregatesFilter<"checkpoints"> | string | null
    checkpoint?: JsonWithAggregatesFilter<"checkpoints">
    metadata?: JsonWithAggregatesFilter<"checkpoints">
  }

  export type ProjectCreateInput = {
    id?: string
    name: string
    createdAt?: Date | string
    updatedAt?: Date | string
    threadId?: string | null
    latestCheckpointId?: string | null
    fileVersions?: FileVersionCreateNestedManyWithoutProjectInput
    user: UserCreateNestedOneWithoutProjectsInput
    ProjectChatMessages?: ProjectChatMessagesCreateNestedManyWithoutProjectInput
    ProjectDB?: ProjectDBCreateNestedOneWithoutProjectInput
    ProjectS3Service?: ProjectS3ServiceCreateNestedOneWithoutProjectInput
    ProjectSandbox?: ProjectSandboxCreateNestedOneWithoutProjectInput
  }

  export type ProjectUncheckedCreateInput = {
    id?: string
    name: string
    userId: string
    createdAt?: Date | string
    updatedAt?: Date | string
    threadId?: string | null
    latestCheckpointId?: string | null
    fileVersions?: FileVersionUncheckedCreateNestedManyWithoutProjectInput
    ProjectChatMessages?: ProjectChatMessagesUncheckedCreateNestedManyWithoutProjectInput
    ProjectDB?: ProjectDBUncheckedCreateNestedOneWithoutProjectInput
    ProjectS3Service?: ProjectS3ServiceUncheckedCreateNestedOneWithoutProjectInput
    ProjectSandbox?: ProjectSandboxUncheckedCreateNestedOneWithoutProjectInput
  }

  export type ProjectUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    threadId?: NullableStringFieldUpdateOperationsInput | string | null
    latestCheckpointId?: NullableStringFieldUpdateOperationsInput | string | null
    fileVersions?: FileVersionUpdateManyWithoutProjectNestedInput
    user?: UserUpdateOneRequiredWithoutProjectsNestedInput
    ProjectChatMessages?: ProjectChatMessagesUpdateManyWithoutProjectNestedInput
    ProjectDB?: ProjectDBUpdateOneWithoutProjectNestedInput
    ProjectS3Service?: ProjectS3ServiceUpdateOneWithoutProjectNestedInput
    ProjectSandbox?: ProjectSandboxUpdateOneWithoutProjectNestedInput
  }

  export type ProjectUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    threadId?: NullableStringFieldUpdateOperationsInput | string | null
    latestCheckpointId?: NullableStringFieldUpdateOperationsInput | string | null
    fileVersions?: FileVersionUncheckedUpdateManyWithoutProjectNestedInput
    ProjectChatMessages?: ProjectChatMessagesUncheckedUpdateManyWithoutProjectNestedInput
    ProjectDB?: ProjectDBUncheckedUpdateOneWithoutProjectNestedInput
    ProjectS3Service?: ProjectS3ServiceUncheckedUpdateOneWithoutProjectNestedInput
    ProjectSandbox?: ProjectSandboxUncheckedUpdateOneWithoutProjectNestedInput
  }

  export type ProjectCreateManyInput = {
    id?: string
    name: string
    userId: string
    createdAt?: Date | string
    updatedAt?: Date | string
    threadId?: string | null
    latestCheckpointId?: string | null
  }

  export type ProjectUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    threadId?: NullableStringFieldUpdateOperationsInput | string | null
    latestCheckpointId?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type ProjectUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    threadId?: NullableStringFieldUpdateOperationsInput | string | null
    latestCheckpointId?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type UserCreateInput = {
    id?: string
    clerkId: string
    projects?: ProjectCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateInput = {
    id?: string
    clerkId: string
    projects?: ProjectUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    clerkId?: StringFieldUpdateOperationsInput | string
    projects?: ProjectUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    clerkId?: StringFieldUpdateOperationsInput | string
    projects?: ProjectUncheckedUpdateManyWithoutUserNestedInput
  }

  export type UserCreateManyInput = {
    id?: string
    clerkId: string
  }

  export type UserUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    clerkId?: StringFieldUpdateOperationsInput | string
  }

  export type UserUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    clerkId?: StringFieldUpdateOperationsInput | string
  }

  export type FileVersionCreateInput = {
    id?: string
    versionNumber: number
    s3Path: string
    filesManifest?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    project: ProjectCreateNestedOneWithoutFileVersionsInput
  }

  export type FileVersionUncheckedCreateInput = {
    id?: string
    projectId: string
    versionNumber: number
    s3Path: string
    filesManifest?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
  }

  export type FileVersionUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    versionNumber?: IntFieldUpdateOperationsInput | number
    s3Path?: StringFieldUpdateOperationsInput | string
    filesManifest?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    project?: ProjectUpdateOneRequiredWithoutFileVersionsNestedInput
  }

  export type FileVersionUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    projectId?: StringFieldUpdateOperationsInput | string
    versionNumber?: IntFieldUpdateOperationsInput | number
    s3Path?: StringFieldUpdateOperationsInput | string
    filesManifest?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FileVersionCreateManyInput = {
    id?: string
    projectId: string
    versionNumber: number
    s3Path: string
    filesManifest?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
  }

  export type FileVersionUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    versionNumber?: IntFieldUpdateOperationsInput | number
    s3Path?: StringFieldUpdateOperationsInput | string
    filesManifest?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FileVersionUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    projectId?: StringFieldUpdateOperationsInput | string
    versionNumber?: IntFieldUpdateOperationsInput | number
    s3Path?: StringFieldUpdateOperationsInput | string
    filesManifest?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProjectChatMessagesCreateInput = {
    id?: string
    message: string
    role: $Enums.MessageRole
    type?: $Enums.MessageType
    createdAt?: Date | string
    updatedAt: Date | string
    Project: ProjectCreateNestedOneWithoutProjectChatMessagesInput
  }

  export type ProjectChatMessagesUncheckedCreateInput = {
    id?: string
    message: string
    role: $Enums.MessageRole
    type?: $Enums.MessageType
    projectId: string
    createdAt?: Date | string
    updatedAt: Date | string
  }

  export type ProjectChatMessagesUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    message?: StringFieldUpdateOperationsInput | string
    role?: EnumMessageRoleFieldUpdateOperationsInput | $Enums.MessageRole
    type?: EnumMessageTypeFieldUpdateOperationsInput | $Enums.MessageType
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    Project?: ProjectUpdateOneRequiredWithoutProjectChatMessagesNestedInput
  }

  export type ProjectChatMessagesUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    message?: StringFieldUpdateOperationsInput | string
    role?: EnumMessageRoleFieldUpdateOperationsInput | $Enums.MessageRole
    type?: EnumMessageTypeFieldUpdateOperationsInput | $Enums.MessageType
    projectId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProjectChatMessagesCreateManyInput = {
    id?: string
    message: string
    role: $Enums.MessageRole
    type?: $Enums.MessageType
    projectId: string
    createdAt?: Date | string
    updatedAt: Date | string
  }

  export type ProjectChatMessagesUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    message?: StringFieldUpdateOperationsInput | string
    role?: EnumMessageRoleFieldUpdateOperationsInput | $Enums.MessageRole
    type?: EnumMessageTypeFieldUpdateOperationsInput | $Enums.MessageType
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProjectChatMessagesUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    message?: StringFieldUpdateOperationsInput | string
    role?: EnumMessageRoleFieldUpdateOperationsInput | $Enums.MessageRole
    type?: EnumMessageTypeFieldUpdateOperationsInput | $Enums.MessageType
    projectId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProjectDBCreateInput = {
    id: string
    dbProvider?: string
    dbUrl: string
    isSchemaSynced?: boolean
    createdAt?: Date | string
    updatedAt: Date | string
    Project: ProjectCreateNestedOneWithoutProjectDBInput
  }

  export type ProjectDBUncheckedCreateInput = {
    id: string
    projectId: string
    dbProvider?: string
    dbUrl: string
    isSchemaSynced?: boolean
    createdAt?: Date | string
    updatedAt: Date | string
  }

  export type ProjectDBUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    dbProvider?: StringFieldUpdateOperationsInput | string
    dbUrl?: StringFieldUpdateOperationsInput | string
    isSchemaSynced?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    Project?: ProjectUpdateOneRequiredWithoutProjectDBNestedInput
  }

  export type ProjectDBUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    projectId?: StringFieldUpdateOperationsInput | string
    dbProvider?: StringFieldUpdateOperationsInput | string
    dbUrl?: StringFieldUpdateOperationsInput | string
    isSchemaSynced?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProjectDBCreateManyInput = {
    id: string
    projectId: string
    dbProvider?: string
    dbUrl: string
    isSchemaSynced?: boolean
    createdAt?: Date | string
    updatedAt: Date | string
  }

  export type ProjectDBUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    dbProvider?: StringFieldUpdateOperationsInput | string
    dbUrl?: StringFieldUpdateOperationsInput | string
    isSchemaSynced?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProjectDBUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    projectId?: StringFieldUpdateOperationsInput | string
    dbProvider?: StringFieldUpdateOperationsInput | string
    dbUrl?: StringFieldUpdateOperationsInput | string
    isSchemaSynced?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProjectS3ServiceCreateInput = {
    id?: string
    s3BucketPath: string
    lastGoodVersion?: number
    hasInitialSync?: boolean
    createdAt?: Date | string
    updatedAt: Date | string
    latestVersion: number
    Project: ProjectCreateNestedOneWithoutProjectS3ServiceInput
  }

  export type ProjectS3ServiceUncheckedCreateInput = {
    id?: string
    projectId: string
    s3BucketPath: string
    lastGoodVersion?: number
    hasInitialSync?: boolean
    createdAt?: Date | string
    updatedAt: Date | string
    latestVersion: number
  }

  export type ProjectS3ServiceUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    s3BucketPath?: StringFieldUpdateOperationsInput | string
    lastGoodVersion?: IntFieldUpdateOperationsInput | number
    hasInitialSync?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    latestVersion?: IntFieldUpdateOperationsInput | number
    Project?: ProjectUpdateOneRequiredWithoutProjectS3ServiceNestedInput
  }

  export type ProjectS3ServiceUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    projectId?: StringFieldUpdateOperationsInput | string
    s3BucketPath?: StringFieldUpdateOperationsInput | string
    lastGoodVersion?: IntFieldUpdateOperationsInput | number
    hasInitialSync?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    latestVersion?: IntFieldUpdateOperationsInput | number
  }

  export type ProjectS3ServiceCreateManyInput = {
    id?: string
    projectId: string
    s3BucketPath: string
    lastGoodVersion?: number
    hasInitialSync?: boolean
    createdAt?: Date | string
    updatedAt: Date | string
    latestVersion: number
  }

  export type ProjectS3ServiceUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    s3BucketPath?: StringFieldUpdateOperationsInput | string
    lastGoodVersion?: IntFieldUpdateOperationsInput | number
    hasInitialSync?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    latestVersion?: IntFieldUpdateOperationsInput | number
  }

  export type ProjectS3ServiceUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    projectId?: StringFieldUpdateOperationsInput | string
    s3BucketPath?: StringFieldUpdateOperationsInput | string
    lastGoodVersion?: IntFieldUpdateOperationsInput | number
    hasInitialSync?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    latestVersion?: IntFieldUpdateOperationsInput | number
  }

  export type ProjectSandboxCreateInput = {
    id?: string
    sandboxId: string
    sandboxStatus?: $Enums.SandboxStatus
    sandboxCreatedAt?: Date | string | null
    sandboxExpiresAt?: Date | string | null
    sandboxTemplateId?: string
    createdAt?: Date | string
    updatedAt: Date | string
    Project: ProjectCreateNestedOneWithoutProjectSandboxInput
  }

  export type ProjectSandboxUncheckedCreateInput = {
    id?: string
    projectId: string
    sandboxId: string
    sandboxStatus?: $Enums.SandboxStatus
    sandboxCreatedAt?: Date | string | null
    sandboxExpiresAt?: Date | string | null
    sandboxTemplateId?: string
    createdAt?: Date | string
    updatedAt: Date | string
  }

  export type ProjectSandboxUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    sandboxId?: StringFieldUpdateOperationsInput | string
    sandboxStatus?: EnumSandboxStatusFieldUpdateOperationsInput | $Enums.SandboxStatus
    sandboxCreatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    sandboxExpiresAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    sandboxTemplateId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    Project?: ProjectUpdateOneRequiredWithoutProjectSandboxNestedInput
  }

  export type ProjectSandboxUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    projectId?: StringFieldUpdateOperationsInput | string
    sandboxId?: StringFieldUpdateOperationsInput | string
    sandboxStatus?: EnumSandboxStatusFieldUpdateOperationsInput | $Enums.SandboxStatus
    sandboxCreatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    sandboxExpiresAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    sandboxTemplateId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProjectSandboxCreateManyInput = {
    id?: string
    projectId: string
    sandboxId: string
    sandboxStatus?: $Enums.SandboxStatus
    sandboxCreatedAt?: Date | string | null
    sandboxExpiresAt?: Date | string | null
    sandboxTemplateId?: string
    createdAt?: Date | string
    updatedAt: Date | string
  }

  export type ProjectSandboxUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    sandboxId?: StringFieldUpdateOperationsInput | string
    sandboxStatus?: EnumSandboxStatusFieldUpdateOperationsInput | $Enums.SandboxStatus
    sandboxCreatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    sandboxExpiresAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    sandboxTemplateId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProjectSandboxUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    projectId?: StringFieldUpdateOperationsInput | string
    sandboxId?: StringFieldUpdateOperationsInput | string
    sandboxStatus?: EnumSandboxStatusFieldUpdateOperationsInput | $Enums.SandboxStatus
    sandboxCreatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    sandboxExpiresAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    sandboxTemplateId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type checkpoint_blobsCreateInput = {
    thread_id: string
    checkpoint_ns?: string
    channel: string
    version: string
    type: string
    blob?: Buffer | null
  }

  export type checkpoint_blobsUncheckedCreateInput = {
    thread_id: string
    checkpoint_ns?: string
    channel: string
    version: string
    type: string
    blob?: Buffer | null
  }

  export type checkpoint_blobsUpdateInput = {
    thread_id?: StringFieldUpdateOperationsInput | string
    checkpoint_ns?: StringFieldUpdateOperationsInput | string
    channel?: StringFieldUpdateOperationsInput | string
    version?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    blob?: NullableBytesFieldUpdateOperationsInput | Buffer | null
  }

  export type checkpoint_blobsUncheckedUpdateInput = {
    thread_id?: StringFieldUpdateOperationsInput | string
    checkpoint_ns?: StringFieldUpdateOperationsInput | string
    channel?: StringFieldUpdateOperationsInput | string
    version?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    blob?: NullableBytesFieldUpdateOperationsInput | Buffer | null
  }

  export type checkpoint_blobsCreateManyInput = {
    thread_id: string
    checkpoint_ns?: string
    channel: string
    version: string
    type: string
    blob?: Buffer | null
  }

  export type checkpoint_blobsUpdateManyMutationInput = {
    thread_id?: StringFieldUpdateOperationsInput | string
    checkpoint_ns?: StringFieldUpdateOperationsInput | string
    channel?: StringFieldUpdateOperationsInput | string
    version?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    blob?: NullableBytesFieldUpdateOperationsInput | Buffer | null
  }

  export type checkpoint_blobsUncheckedUpdateManyInput = {
    thread_id?: StringFieldUpdateOperationsInput | string
    checkpoint_ns?: StringFieldUpdateOperationsInput | string
    channel?: StringFieldUpdateOperationsInput | string
    version?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    blob?: NullableBytesFieldUpdateOperationsInput | Buffer | null
  }

  export type checkpoint_migrationsCreateInput = {
    v: number
  }

  export type checkpoint_migrationsUncheckedCreateInput = {
    v: number
  }

  export type checkpoint_migrationsUpdateInput = {
    v?: IntFieldUpdateOperationsInput | number
  }

  export type checkpoint_migrationsUncheckedUpdateInput = {
    v?: IntFieldUpdateOperationsInput | number
  }

  export type checkpoint_migrationsCreateManyInput = {
    v: number
  }

  export type checkpoint_migrationsUpdateManyMutationInput = {
    v?: IntFieldUpdateOperationsInput | number
  }

  export type checkpoint_migrationsUncheckedUpdateManyInput = {
    v?: IntFieldUpdateOperationsInput | number
  }

  export type checkpoint_writesCreateInput = {
    thread_id: string
    checkpoint_ns?: string
    checkpoint_id: string
    task_id: string
    idx: number
    channel: string
    type?: string | null
    blob: Buffer
  }

  export type checkpoint_writesUncheckedCreateInput = {
    thread_id: string
    checkpoint_ns?: string
    checkpoint_id: string
    task_id: string
    idx: number
    channel: string
    type?: string | null
    blob: Buffer
  }

  export type checkpoint_writesUpdateInput = {
    thread_id?: StringFieldUpdateOperationsInput | string
    checkpoint_ns?: StringFieldUpdateOperationsInput | string
    checkpoint_id?: StringFieldUpdateOperationsInput | string
    task_id?: StringFieldUpdateOperationsInput | string
    idx?: IntFieldUpdateOperationsInput | number
    channel?: StringFieldUpdateOperationsInput | string
    type?: NullableStringFieldUpdateOperationsInput | string | null
    blob?: BytesFieldUpdateOperationsInput | Buffer
  }

  export type checkpoint_writesUncheckedUpdateInput = {
    thread_id?: StringFieldUpdateOperationsInput | string
    checkpoint_ns?: StringFieldUpdateOperationsInput | string
    checkpoint_id?: StringFieldUpdateOperationsInput | string
    task_id?: StringFieldUpdateOperationsInput | string
    idx?: IntFieldUpdateOperationsInput | number
    channel?: StringFieldUpdateOperationsInput | string
    type?: NullableStringFieldUpdateOperationsInput | string | null
    blob?: BytesFieldUpdateOperationsInput | Buffer
  }

  export type checkpoint_writesCreateManyInput = {
    thread_id: string
    checkpoint_ns?: string
    checkpoint_id: string
    task_id: string
    idx: number
    channel: string
    type?: string | null
    blob: Buffer
  }

  export type checkpoint_writesUpdateManyMutationInput = {
    thread_id?: StringFieldUpdateOperationsInput | string
    checkpoint_ns?: StringFieldUpdateOperationsInput | string
    checkpoint_id?: StringFieldUpdateOperationsInput | string
    task_id?: StringFieldUpdateOperationsInput | string
    idx?: IntFieldUpdateOperationsInput | number
    channel?: StringFieldUpdateOperationsInput | string
    type?: NullableStringFieldUpdateOperationsInput | string | null
    blob?: BytesFieldUpdateOperationsInput | Buffer
  }

  export type checkpoint_writesUncheckedUpdateManyInput = {
    thread_id?: StringFieldUpdateOperationsInput | string
    checkpoint_ns?: StringFieldUpdateOperationsInput | string
    checkpoint_id?: StringFieldUpdateOperationsInput | string
    task_id?: StringFieldUpdateOperationsInput | string
    idx?: IntFieldUpdateOperationsInput | number
    channel?: StringFieldUpdateOperationsInput | string
    type?: NullableStringFieldUpdateOperationsInput | string | null
    blob?: BytesFieldUpdateOperationsInput | Buffer
  }

  export type checkpointsCreateInput = {
    thread_id: string
    checkpoint_ns?: string
    checkpoint_id: string
    parent_checkpoint_id?: string | null
    type?: string | null
    checkpoint: JsonNullValueInput | InputJsonValue
    metadata?: JsonNullValueInput | InputJsonValue
  }

  export type checkpointsUncheckedCreateInput = {
    thread_id: string
    checkpoint_ns?: string
    checkpoint_id: string
    parent_checkpoint_id?: string | null
    type?: string | null
    checkpoint: JsonNullValueInput | InputJsonValue
    metadata?: JsonNullValueInput | InputJsonValue
  }

  export type checkpointsUpdateInput = {
    thread_id?: StringFieldUpdateOperationsInput | string
    checkpoint_ns?: StringFieldUpdateOperationsInput | string
    checkpoint_id?: StringFieldUpdateOperationsInput | string
    parent_checkpoint_id?: NullableStringFieldUpdateOperationsInput | string | null
    type?: NullableStringFieldUpdateOperationsInput | string | null
    checkpoint?: JsonNullValueInput | InputJsonValue
    metadata?: JsonNullValueInput | InputJsonValue
  }

  export type checkpointsUncheckedUpdateInput = {
    thread_id?: StringFieldUpdateOperationsInput | string
    checkpoint_ns?: StringFieldUpdateOperationsInput | string
    checkpoint_id?: StringFieldUpdateOperationsInput | string
    parent_checkpoint_id?: NullableStringFieldUpdateOperationsInput | string | null
    type?: NullableStringFieldUpdateOperationsInput | string | null
    checkpoint?: JsonNullValueInput | InputJsonValue
    metadata?: JsonNullValueInput | InputJsonValue
  }

  export type checkpointsCreateManyInput = {
    thread_id: string
    checkpoint_ns?: string
    checkpoint_id: string
    parent_checkpoint_id?: string | null
    type?: string | null
    checkpoint: JsonNullValueInput | InputJsonValue
    metadata?: JsonNullValueInput | InputJsonValue
  }

  export type checkpointsUpdateManyMutationInput = {
    thread_id?: StringFieldUpdateOperationsInput | string
    checkpoint_ns?: StringFieldUpdateOperationsInput | string
    checkpoint_id?: StringFieldUpdateOperationsInput | string
    parent_checkpoint_id?: NullableStringFieldUpdateOperationsInput | string | null
    type?: NullableStringFieldUpdateOperationsInput | string | null
    checkpoint?: JsonNullValueInput | InputJsonValue
    metadata?: JsonNullValueInput | InputJsonValue
  }

  export type checkpointsUncheckedUpdateManyInput = {
    thread_id?: StringFieldUpdateOperationsInput | string
    checkpoint_ns?: StringFieldUpdateOperationsInput | string
    checkpoint_id?: StringFieldUpdateOperationsInput | string
    parent_checkpoint_id?: NullableStringFieldUpdateOperationsInput | string | null
    type?: NullableStringFieldUpdateOperationsInput | string | null
    checkpoint?: JsonNullValueInput | InputJsonValue
    metadata?: JsonNullValueInput | InputJsonValue
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type FileVersionListRelationFilter = {
    every?: FileVersionWhereInput
    some?: FileVersionWhereInput
    none?: FileVersionWhereInput
  }

  export type UserRelationFilter = {
    is?: UserWhereInput
    isNot?: UserWhereInput
  }

  export type ProjectChatMessagesListRelationFilter = {
    every?: ProjectChatMessagesWhereInput
    some?: ProjectChatMessagesWhereInput
    none?: ProjectChatMessagesWhereInput
  }

  export type ProjectDBNullableRelationFilter = {
    is?: ProjectDBWhereInput | null
    isNot?: ProjectDBWhereInput | null
  }

  export type ProjectS3ServiceNullableRelationFilter = {
    is?: ProjectS3ServiceWhereInput | null
    isNot?: ProjectS3ServiceWhereInput | null
  }

  export type ProjectSandboxNullableRelationFilter = {
    is?: ProjectSandboxWhereInput | null
    isNot?: ProjectSandboxWhereInput | null
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type FileVersionOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ProjectChatMessagesOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ProjectCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    userId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    threadId?: SortOrder
    latestCheckpointId?: SortOrder
  }

  export type ProjectMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    userId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    threadId?: SortOrder
    latestCheckpointId?: SortOrder
  }

  export type ProjectMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    userId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    threadId?: SortOrder
    latestCheckpointId?: SortOrder
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type ProjectListRelationFilter = {
    every?: ProjectWhereInput
    some?: ProjectWhereInput
    none?: ProjectWhereInput
  }

  export type ProjectOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type UserCountOrderByAggregateInput = {
    id?: SortOrder
    clerkId?: SortOrder
  }

  export type UserMaxOrderByAggregateInput = {
    id?: SortOrder
    clerkId?: SortOrder
  }

  export type UserMinOrderByAggregateInput = {
    id?: SortOrder
    clerkId?: SortOrder
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }
  export type JsonNullableFilter<$PrismaModel = never> = 
    | PatchUndefined<
        Either<Required<JsonNullableFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonNullableFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonNullableFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonNullableFilterBase<$PrismaModel>>, 'path'>>

  export type JsonNullableFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type ProjectRelationFilter = {
    is?: ProjectWhereInput
    isNot?: ProjectWhereInput
  }

  export type FileVersionCountOrderByAggregateInput = {
    id?: SortOrder
    projectId?: SortOrder
    versionNumber?: SortOrder
    s3Path?: SortOrder
    filesManifest?: SortOrder
    createdAt?: SortOrder
  }

  export type FileVersionAvgOrderByAggregateInput = {
    versionNumber?: SortOrder
  }

  export type FileVersionMaxOrderByAggregateInput = {
    id?: SortOrder
    projectId?: SortOrder
    versionNumber?: SortOrder
    s3Path?: SortOrder
    createdAt?: SortOrder
  }

  export type FileVersionMinOrderByAggregateInput = {
    id?: SortOrder
    projectId?: SortOrder
    versionNumber?: SortOrder
    s3Path?: SortOrder
    createdAt?: SortOrder
  }

  export type FileVersionSumOrderByAggregateInput = {
    versionNumber?: SortOrder
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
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
  export type JsonNullableWithAggregatesFilter<$PrismaModel = never> = 
    | PatchUndefined<
        Either<Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, 'path'>>

  export type JsonNullableWithAggregatesFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedJsonNullableFilter<$PrismaModel>
    _max?: NestedJsonNullableFilter<$PrismaModel>
  }

  export type EnumMessageRoleFilter<$PrismaModel = never> = {
    equals?: $Enums.MessageRole | EnumMessageRoleFieldRefInput<$PrismaModel>
    in?: $Enums.MessageRole[] | ListEnumMessageRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.MessageRole[] | ListEnumMessageRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumMessageRoleFilter<$PrismaModel> | $Enums.MessageRole
  }

  export type EnumMessageTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.MessageType | EnumMessageTypeFieldRefInput<$PrismaModel>
    in?: $Enums.MessageType[] | ListEnumMessageTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.MessageType[] | ListEnumMessageTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumMessageTypeFilter<$PrismaModel> | $Enums.MessageType
  }

  export type ProjectChatMessagesCountOrderByAggregateInput = {
    id?: SortOrder
    message?: SortOrder
    role?: SortOrder
    type?: SortOrder
    projectId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ProjectChatMessagesMaxOrderByAggregateInput = {
    id?: SortOrder
    message?: SortOrder
    role?: SortOrder
    type?: SortOrder
    projectId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ProjectChatMessagesMinOrderByAggregateInput = {
    id?: SortOrder
    message?: SortOrder
    role?: SortOrder
    type?: SortOrder
    projectId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type EnumMessageRoleWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.MessageRole | EnumMessageRoleFieldRefInput<$PrismaModel>
    in?: $Enums.MessageRole[] | ListEnumMessageRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.MessageRole[] | ListEnumMessageRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumMessageRoleWithAggregatesFilter<$PrismaModel> | $Enums.MessageRole
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumMessageRoleFilter<$PrismaModel>
    _max?: NestedEnumMessageRoleFilter<$PrismaModel>
  }

  export type EnumMessageTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.MessageType | EnumMessageTypeFieldRefInput<$PrismaModel>
    in?: $Enums.MessageType[] | ListEnumMessageTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.MessageType[] | ListEnumMessageTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumMessageTypeWithAggregatesFilter<$PrismaModel> | $Enums.MessageType
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumMessageTypeFilter<$PrismaModel>
    _max?: NestedEnumMessageTypeFilter<$PrismaModel>
  }

  export type BoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type ProjectDBCountOrderByAggregateInput = {
    id?: SortOrder
    projectId?: SortOrder
    dbProvider?: SortOrder
    dbUrl?: SortOrder
    isSchemaSynced?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ProjectDBMaxOrderByAggregateInput = {
    id?: SortOrder
    projectId?: SortOrder
    dbProvider?: SortOrder
    dbUrl?: SortOrder
    isSchemaSynced?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ProjectDBMinOrderByAggregateInput = {
    id?: SortOrder
    projectId?: SortOrder
    dbProvider?: SortOrder
    dbUrl?: SortOrder
    isSchemaSynced?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type BoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type ProjectS3ServiceCountOrderByAggregateInput = {
    id?: SortOrder
    projectId?: SortOrder
    s3BucketPath?: SortOrder
    lastGoodVersion?: SortOrder
    hasInitialSync?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    latestVersion?: SortOrder
  }

  export type ProjectS3ServiceAvgOrderByAggregateInput = {
    lastGoodVersion?: SortOrder
    latestVersion?: SortOrder
  }

  export type ProjectS3ServiceMaxOrderByAggregateInput = {
    id?: SortOrder
    projectId?: SortOrder
    s3BucketPath?: SortOrder
    lastGoodVersion?: SortOrder
    hasInitialSync?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    latestVersion?: SortOrder
  }

  export type ProjectS3ServiceMinOrderByAggregateInput = {
    id?: SortOrder
    projectId?: SortOrder
    s3BucketPath?: SortOrder
    lastGoodVersion?: SortOrder
    hasInitialSync?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    latestVersion?: SortOrder
  }

  export type ProjectS3ServiceSumOrderByAggregateInput = {
    lastGoodVersion?: SortOrder
    latestVersion?: SortOrder
  }

  export type EnumSandboxStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.SandboxStatus | EnumSandboxStatusFieldRefInput<$PrismaModel>
    in?: $Enums.SandboxStatus[] | ListEnumSandboxStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.SandboxStatus[] | ListEnumSandboxStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumSandboxStatusFilter<$PrismaModel> | $Enums.SandboxStatus
  }

  export type DateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type ProjectSandboxCountOrderByAggregateInput = {
    id?: SortOrder
    projectId?: SortOrder
    sandboxId?: SortOrder
    sandboxStatus?: SortOrder
    sandboxCreatedAt?: SortOrder
    sandboxExpiresAt?: SortOrder
    sandboxTemplateId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ProjectSandboxMaxOrderByAggregateInput = {
    id?: SortOrder
    projectId?: SortOrder
    sandboxId?: SortOrder
    sandboxStatus?: SortOrder
    sandboxCreatedAt?: SortOrder
    sandboxExpiresAt?: SortOrder
    sandboxTemplateId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ProjectSandboxMinOrderByAggregateInput = {
    id?: SortOrder
    projectId?: SortOrder
    sandboxId?: SortOrder
    sandboxStatus?: SortOrder
    sandboxCreatedAt?: SortOrder
    sandboxExpiresAt?: SortOrder
    sandboxTemplateId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type EnumSandboxStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.SandboxStatus | EnumSandboxStatusFieldRefInput<$PrismaModel>
    in?: $Enums.SandboxStatus[] | ListEnumSandboxStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.SandboxStatus[] | ListEnumSandboxStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumSandboxStatusWithAggregatesFilter<$PrismaModel> | $Enums.SandboxStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumSandboxStatusFilter<$PrismaModel>
    _max?: NestedEnumSandboxStatusFilter<$PrismaModel>
  }

  export type DateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type BytesNullableFilter<$PrismaModel = never> = {
    equals?: Buffer | BytesFieldRefInput<$PrismaModel> | null
    in?: Buffer[] | ListBytesFieldRefInput<$PrismaModel> | null
    notIn?: Buffer[] | ListBytesFieldRefInput<$PrismaModel> | null
    not?: NestedBytesNullableFilter<$PrismaModel> | Buffer | null
  }

  export type checkpoint_blobsThread_idCheckpoint_nsChannelVersionCompoundUniqueInput = {
    thread_id: string
    checkpoint_ns: string
    channel: string
    version: string
  }

  export type checkpoint_blobsCountOrderByAggregateInput = {
    thread_id?: SortOrder
    checkpoint_ns?: SortOrder
    channel?: SortOrder
    version?: SortOrder
    type?: SortOrder
    blob?: SortOrder
  }

  export type checkpoint_blobsMaxOrderByAggregateInput = {
    thread_id?: SortOrder
    checkpoint_ns?: SortOrder
    channel?: SortOrder
    version?: SortOrder
    type?: SortOrder
    blob?: SortOrder
  }

  export type checkpoint_blobsMinOrderByAggregateInput = {
    thread_id?: SortOrder
    checkpoint_ns?: SortOrder
    channel?: SortOrder
    version?: SortOrder
    type?: SortOrder
    blob?: SortOrder
  }

  export type BytesNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Buffer | BytesFieldRefInput<$PrismaModel> | null
    in?: Buffer[] | ListBytesFieldRefInput<$PrismaModel> | null
    notIn?: Buffer[] | ListBytesFieldRefInput<$PrismaModel> | null
    not?: NestedBytesNullableWithAggregatesFilter<$PrismaModel> | Buffer | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedBytesNullableFilter<$PrismaModel>
    _max?: NestedBytesNullableFilter<$PrismaModel>
  }

  export type checkpoint_migrationsCountOrderByAggregateInput = {
    v?: SortOrder
  }

  export type checkpoint_migrationsAvgOrderByAggregateInput = {
    v?: SortOrder
  }

  export type checkpoint_migrationsMaxOrderByAggregateInput = {
    v?: SortOrder
  }

  export type checkpoint_migrationsMinOrderByAggregateInput = {
    v?: SortOrder
  }

  export type checkpoint_migrationsSumOrderByAggregateInput = {
    v?: SortOrder
  }

  export type BytesFilter<$PrismaModel = never> = {
    equals?: Buffer | BytesFieldRefInput<$PrismaModel>
    in?: Buffer[] | ListBytesFieldRefInput<$PrismaModel>
    notIn?: Buffer[] | ListBytesFieldRefInput<$PrismaModel>
    not?: NestedBytesFilter<$PrismaModel> | Buffer
  }

  export type checkpoint_writesThread_idCheckpoint_nsCheckpoint_idTask_idIdxCompoundUniqueInput = {
    thread_id: string
    checkpoint_ns: string
    checkpoint_id: string
    task_id: string
    idx: number
  }

  export type checkpoint_writesCountOrderByAggregateInput = {
    thread_id?: SortOrder
    checkpoint_ns?: SortOrder
    checkpoint_id?: SortOrder
    task_id?: SortOrder
    idx?: SortOrder
    channel?: SortOrder
    type?: SortOrder
    blob?: SortOrder
  }

  export type checkpoint_writesAvgOrderByAggregateInput = {
    idx?: SortOrder
  }

  export type checkpoint_writesMaxOrderByAggregateInput = {
    thread_id?: SortOrder
    checkpoint_ns?: SortOrder
    checkpoint_id?: SortOrder
    task_id?: SortOrder
    idx?: SortOrder
    channel?: SortOrder
    type?: SortOrder
    blob?: SortOrder
  }

  export type checkpoint_writesMinOrderByAggregateInput = {
    thread_id?: SortOrder
    checkpoint_ns?: SortOrder
    checkpoint_id?: SortOrder
    task_id?: SortOrder
    idx?: SortOrder
    channel?: SortOrder
    type?: SortOrder
    blob?: SortOrder
  }

  export type checkpoint_writesSumOrderByAggregateInput = {
    idx?: SortOrder
  }

  export type BytesWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Buffer | BytesFieldRefInput<$PrismaModel>
    in?: Buffer[] | ListBytesFieldRefInput<$PrismaModel>
    notIn?: Buffer[] | ListBytesFieldRefInput<$PrismaModel>
    not?: NestedBytesWithAggregatesFilter<$PrismaModel> | Buffer
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBytesFilter<$PrismaModel>
    _max?: NestedBytesFilter<$PrismaModel>
  }
  export type JsonFilter<$PrismaModel = never> = 
    | PatchUndefined<
        Either<Required<JsonFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonFilterBase<$PrismaModel>>, 'path'>>

  export type JsonFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type checkpointsThread_idCheckpoint_nsCheckpoint_idCompoundUniqueInput = {
    thread_id: string
    checkpoint_ns: string
    checkpoint_id: string
  }

  export type checkpointsCountOrderByAggregateInput = {
    thread_id?: SortOrder
    checkpoint_ns?: SortOrder
    checkpoint_id?: SortOrder
    parent_checkpoint_id?: SortOrder
    type?: SortOrder
    checkpoint?: SortOrder
    metadata?: SortOrder
  }

  export type checkpointsMaxOrderByAggregateInput = {
    thread_id?: SortOrder
    checkpoint_ns?: SortOrder
    checkpoint_id?: SortOrder
    parent_checkpoint_id?: SortOrder
    type?: SortOrder
  }

  export type checkpointsMinOrderByAggregateInput = {
    thread_id?: SortOrder
    checkpoint_ns?: SortOrder
    checkpoint_id?: SortOrder
    parent_checkpoint_id?: SortOrder
    type?: SortOrder
  }
  export type JsonWithAggregatesFilter<$PrismaModel = never> = 
    | PatchUndefined<
        Either<Required<JsonWithAggregatesFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonWithAggregatesFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonWithAggregatesFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonWithAggregatesFilterBase<$PrismaModel>>, 'path'>>

  export type JsonWithAggregatesFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedJsonFilter<$PrismaModel>
    _max?: NestedJsonFilter<$PrismaModel>
  }

  export type FileVersionCreateNestedManyWithoutProjectInput = {
    create?: XOR<FileVersionCreateWithoutProjectInput, FileVersionUncheckedCreateWithoutProjectInput> | FileVersionCreateWithoutProjectInput[] | FileVersionUncheckedCreateWithoutProjectInput[]
    connectOrCreate?: FileVersionCreateOrConnectWithoutProjectInput | FileVersionCreateOrConnectWithoutProjectInput[]
    createMany?: FileVersionCreateManyProjectInputEnvelope
    connect?: FileVersionWhereUniqueInput | FileVersionWhereUniqueInput[]
  }

  export type UserCreateNestedOneWithoutProjectsInput = {
    create?: XOR<UserCreateWithoutProjectsInput, UserUncheckedCreateWithoutProjectsInput>
    connectOrCreate?: UserCreateOrConnectWithoutProjectsInput
    connect?: UserWhereUniqueInput
  }

  export type ProjectChatMessagesCreateNestedManyWithoutProjectInput = {
    create?: XOR<ProjectChatMessagesCreateWithoutProjectInput, ProjectChatMessagesUncheckedCreateWithoutProjectInput> | ProjectChatMessagesCreateWithoutProjectInput[] | ProjectChatMessagesUncheckedCreateWithoutProjectInput[]
    connectOrCreate?: ProjectChatMessagesCreateOrConnectWithoutProjectInput | ProjectChatMessagesCreateOrConnectWithoutProjectInput[]
    createMany?: ProjectChatMessagesCreateManyProjectInputEnvelope
    connect?: ProjectChatMessagesWhereUniqueInput | ProjectChatMessagesWhereUniqueInput[]
  }

  export type ProjectDBCreateNestedOneWithoutProjectInput = {
    create?: XOR<ProjectDBCreateWithoutProjectInput, ProjectDBUncheckedCreateWithoutProjectInput>
    connectOrCreate?: ProjectDBCreateOrConnectWithoutProjectInput
    connect?: ProjectDBWhereUniqueInput
  }

  export type ProjectS3ServiceCreateNestedOneWithoutProjectInput = {
    create?: XOR<ProjectS3ServiceCreateWithoutProjectInput, ProjectS3ServiceUncheckedCreateWithoutProjectInput>
    connectOrCreate?: ProjectS3ServiceCreateOrConnectWithoutProjectInput
    connect?: ProjectS3ServiceWhereUniqueInput
  }

  export type ProjectSandboxCreateNestedOneWithoutProjectInput = {
    create?: XOR<ProjectSandboxCreateWithoutProjectInput, ProjectSandboxUncheckedCreateWithoutProjectInput>
    connectOrCreate?: ProjectSandboxCreateOrConnectWithoutProjectInput
    connect?: ProjectSandboxWhereUniqueInput
  }

  export type FileVersionUncheckedCreateNestedManyWithoutProjectInput = {
    create?: XOR<FileVersionCreateWithoutProjectInput, FileVersionUncheckedCreateWithoutProjectInput> | FileVersionCreateWithoutProjectInput[] | FileVersionUncheckedCreateWithoutProjectInput[]
    connectOrCreate?: FileVersionCreateOrConnectWithoutProjectInput | FileVersionCreateOrConnectWithoutProjectInput[]
    createMany?: FileVersionCreateManyProjectInputEnvelope
    connect?: FileVersionWhereUniqueInput | FileVersionWhereUniqueInput[]
  }

  export type ProjectChatMessagesUncheckedCreateNestedManyWithoutProjectInput = {
    create?: XOR<ProjectChatMessagesCreateWithoutProjectInput, ProjectChatMessagesUncheckedCreateWithoutProjectInput> | ProjectChatMessagesCreateWithoutProjectInput[] | ProjectChatMessagesUncheckedCreateWithoutProjectInput[]
    connectOrCreate?: ProjectChatMessagesCreateOrConnectWithoutProjectInput | ProjectChatMessagesCreateOrConnectWithoutProjectInput[]
    createMany?: ProjectChatMessagesCreateManyProjectInputEnvelope
    connect?: ProjectChatMessagesWhereUniqueInput | ProjectChatMessagesWhereUniqueInput[]
  }

  export type ProjectDBUncheckedCreateNestedOneWithoutProjectInput = {
    create?: XOR<ProjectDBCreateWithoutProjectInput, ProjectDBUncheckedCreateWithoutProjectInput>
    connectOrCreate?: ProjectDBCreateOrConnectWithoutProjectInput
    connect?: ProjectDBWhereUniqueInput
  }

  export type ProjectS3ServiceUncheckedCreateNestedOneWithoutProjectInput = {
    create?: XOR<ProjectS3ServiceCreateWithoutProjectInput, ProjectS3ServiceUncheckedCreateWithoutProjectInput>
    connectOrCreate?: ProjectS3ServiceCreateOrConnectWithoutProjectInput
    connect?: ProjectS3ServiceWhereUniqueInput
  }

  export type ProjectSandboxUncheckedCreateNestedOneWithoutProjectInput = {
    create?: XOR<ProjectSandboxCreateWithoutProjectInput, ProjectSandboxUncheckedCreateWithoutProjectInput>
    connectOrCreate?: ProjectSandboxCreateOrConnectWithoutProjectInput
    connect?: ProjectSandboxWhereUniqueInput
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type FileVersionUpdateManyWithoutProjectNestedInput = {
    create?: XOR<FileVersionCreateWithoutProjectInput, FileVersionUncheckedCreateWithoutProjectInput> | FileVersionCreateWithoutProjectInput[] | FileVersionUncheckedCreateWithoutProjectInput[]
    connectOrCreate?: FileVersionCreateOrConnectWithoutProjectInput | FileVersionCreateOrConnectWithoutProjectInput[]
    upsert?: FileVersionUpsertWithWhereUniqueWithoutProjectInput | FileVersionUpsertWithWhereUniqueWithoutProjectInput[]
    createMany?: FileVersionCreateManyProjectInputEnvelope
    set?: FileVersionWhereUniqueInput | FileVersionWhereUniqueInput[]
    disconnect?: FileVersionWhereUniqueInput | FileVersionWhereUniqueInput[]
    delete?: FileVersionWhereUniqueInput | FileVersionWhereUniqueInput[]
    connect?: FileVersionWhereUniqueInput | FileVersionWhereUniqueInput[]
    update?: FileVersionUpdateWithWhereUniqueWithoutProjectInput | FileVersionUpdateWithWhereUniqueWithoutProjectInput[]
    updateMany?: FileVersionUpdateManyWithWhereWithoutProjectInput | FileVersionUpdateManyWithWhereWithoutProjectInput[]
    deleteMany?: FileVersionScalarWhereInput | FileVersionScalarWhereInput[]
  }

  export type UserUpdateOneRequiredWithoutProjectsNestedInput = {
    create?: XOR<UserCreateWithoutProjectsInput, UserUncheckedCreateWithoutProjectsInput>
    connectOrCreate?: UserCreateOrConnectWithoutProjectsInput
    upsert?: UserUpsertWithoutProjectsInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutProjectsInput, UserUpdateWithoutProjectsInput>, UserUncheckedUpdateWithoutProjectsInput>
  }

  export type ProjectChatMessagesUpdateManyWithoutProjectNestedInput = {
    create?: XOR<ProjectChatMessagesCreateWithoutProjectInput, ProjectChatMessagesUncheckedCreateWithoutProjectInput> | ProjectChatMessagesCreateWithoutProjectInput[] | ProjectChatMessagesUncheckedCreateWithoutProjectInput[]
    connectOrCreate?: ProjectChatMessagesCreateOrConnectWithoutProjectInput | ProjectChatMessagesCreateOrConnectWithoutProjectInput[]
    upsert?: ProjectChatMessagesUpsertWithWhereUniqueWithoutProjectInput | ProjectChatMessagesUpsertWithWhereUniqueWithoutProjectInput[]
    createMany?: ProjectChatMessagesCreateManyProjectInputEnvelope
    set?: ProjectChatMessagesWhereUniqueInput | ProjectChatMessagesWhereUniqueInput[]
    disconnect?: ProjectChatMessagesWhereUniqueInput | ProjectChatMessagesWhereUniqueInput[]
    delete?: ProjectChatMessagesWhereUniqueInput | ProjectChatMessagesWhereUniqueInput[]
    connect?: ProjectChatMessagesWhereUniqueInput | ProjectChatMessagesWhereUniqueInput[]
    update?: ProjectChatMessagesUpdateWithWhereUniqueWithoutProjectInput | ProjectChatMessagesUpdateWithWhereUniqueWithoutProjectInput[]
    updateMany?: ProjectChatMessagesUpdateManyWithWhereWithoutProjectInput | ProjectChatMessagesUpdateManyWithWhereWithoutProjectInput[]
    deleteMany?: ProjectChatMessagesScalarWhereInput | ProjectChatMessagesScalarWhereInput[]
  }

  export type ProjectDBUpdateOneWithoutProjectNestedInput = {
    create?: XOR<ProjectDBCreateWithoutProjectInput, ProjectDBUncheckedCreateWithoutProjectInput>
    connectOrCreate?: ProjectDBCreateOrConnectWithoutProjectInput
    upsert?: ProjectDBUpsertWithoutProjectInput
    disconnect?: ProjectDBWhereInput | boolean
    delete?: ProjectDBWhereInput | boolean
    connect?: ProjectDBWhereUniqueInput
    update?: XOR<XOR<ProjectDBUpdateToOneWithWhereWithoutProjectInput, ProjectDBUpdateWithoutProjectInput>, ProjectDBUncheckedUpdateWithoutProjectInput>
  }

  export type ProjectS3ServiceUpdateOneWithoutProjectNestedInput = {
    create?: XOR<ProjectS3ServiceCreateWithoutProjectInput, ProjectS3ServiceUncheckedCreateWithoutProjectInput>
    connectOrCreate?: ProjectS3ServiceCreateOrConnectWithoutProjectInput
    upsert?: ProjectS3ServiceUpsertWithoutProjectInput
    disconnect?: ProjectS3ServiceWhereInput | boolean
    delete?: ProjectS3ServiceWhereInput | boolean
    connect?: ProjectS3ServiceWhereUniqueInput
    update?: XOR<XOR<ProjectS3ServiceUpdateToOneWithWhereWithoutProjectInput, ProjectS3ServiceUpdateWithoutProjectInput>, ProjectS3ServiceUncheckedUpdateWithoutProjectInput>
  }

  export type ProjectSandboxUpdateOneWithoutProjectNestedInput = {
    create?: XOR<ProjectSandboxCreateWithoutProjectInput, ProjectSandboxUncheckedCreateWithoutProjectInput>
    connectOrCreate?: ProjectSandboxCreateOrConnectWithoutProjectInput
    upsert?: ProjectSandboxUpsertWithoutProjectInput
    disconnect?: ProjectSandboxWhereInput | boolean
    delete?: ProjectSandboxWhereInput | boolean
    connect?: ProjectSandboxWhereUniqueInput
    update?: XOR<XOR<ProjectSandboxUpdateToOneWithWhereWithoutProjectInput, ProjectSandboxUpdateWithoutProjectInput>, ProjectSandboxUncheckedUpdateWithoutProjectInput>
  }

  export type FileVersionUncheckedUpdateManyWithoutProjectNestedInput = {
    create?: XOR<FileVersionCreateWithoutProjectInput, FileVersionUncheckedCreateWithoutProjectInput> | FileVersionCreateWithoutProjectInput[] | FileVersionUncheckedCreateWithoutProjectInput[]
    connectOrCreate?: FileVersionCreateOrConnectWithoutProjectInput | FileVersionCreateOrConnectWithoutProjectInput[]
    upsert?: FileVersionUpsertWithWhereUniqueWithoutProjectInput | FileVersionUpsertWithWhereUniqueWithoutProjectInput[]
    createMany?: FileVersionCreateManyProjectInputEnvelope
    set?: FileVersionWhereUniqueInput | FileVersionWhereUniqueInput[]
    disconnect?: FileVersionWhereUniqueInput | FileVersionWhereUniqueInput[]
    delete?: FileVersionWhereUniqueInput | FileVersionWhereUniqueInput[]
    connect?: FileVersionWhereUniqueInput | FileVersionWhereUniqueInput[]
    update?: FileVersionUpdateWithWhereUniqueWithoutProjectInput | FileVersionUpdateWithWhereUniqueWithoutProjectInput[]
    updateMany?: FileVersionUpdateManyWithWhereWithoutProjectInput | FileVersionUpdateManyWithWhereWithoutProjectInput[]
    deleteMany?: FileVersionScalarWhereInput | FileVersionScalarWhereInput[]
  }

  export type ProjectChatMessagesUncheckedUpdateManyWithoutProjectNestedInput = {
    create?: XOR<ProjectChatMessagesCreateWithoutProjectInput, ProjectChatMessagesUncheckedCreateWithoutProjectInput> | ProjectChatMessagesCreateWithoutProjectInput[] | ProjectChatMessagesUncheckedCreateWithoutProjectInput[]
    connectOrCreate?: ProjectChatMessagesCreateOrConnectWithoutProjectInput | ProjectChatMessagesCreateOrConnectWithoutProjectInput[]
    upsert?: ProjectChatMessagesUpsertWithWhereUniqueWithoutProjectInput | ProjectChatMessagesUpsertWithWhereUniqueWithoutProjectInput[]
    createMany?: ProjectChatMessagesCreateManyProjectInputEnvelope
    set?: ProjectChatMessagesWhereUniqueInput | ProjectChatMessagesWhereUniqueInput[]
    disconnect?: ProjectChatMessagesWhereUniqueInput | ProjectChatMessagesWhereUniqueInput[]
    delete?: ProjectChatMessagesWhereUniqueInput | ProjectChatMessagesWhereUniqueInput[]
    connect?: ProjectChatMessagesWhereUniqueInput | ProjectChatMessagesWhereUniqueInput[]
    update?: ProjectChatMessagesUpdateWithWhereUniqueWithoutProjectInput | ProjectChatMessagesUpdateWithWhereUniqueWithoutProjectInput[]
    updateMany?: ProjectChatMessagesUpdateManyWithWhereWithoutProjectInput | ProjectChatMessagesUpdateManyWithWhereWithoutProjectInput[]
    deleteMany?: ProjectChatMessagesScalarWhereInput | ProjectChatMessagesScalarWhereInput[]
  }

  export type ProjectDBUncheckedUpdateOneWithoutProjectNestedInput = {
    create?: XOR<ProjectDBCreateWithoutProjectInput, ProjectDBUncheckedCreateWithoutProjectInput>
    connectOrCreate?: ProjectDBCreateOrConnectWithoutProjectInput
    upsert?: ProjectDBUpsertWithoutProjectInput
    disconnect?: ProjectDBWhereInput | boolean
    delete?: ProjectDBWhereInput | boolean
    connect?: ProjectDBWhereUniqueInput
    update?: XOR<XOR<ProjectDBUpdateToOneWithWhereWithoutProjectInput, ProjectDBUpdateWithoutProjectInput>, ProjectDBUncheckedUpdateWithoutProjectInput>
  }

  export type ProjectS3ServiceUncheckedUpdateOneWithoutProjectNestedInput = {
    create?: XOR<ProjectS3ServiceCreateWithoutProjectInput, ProjectS3ServiceUncheckedCreateWithoutProjectInput>
    connectOrCreate?: ProjectS3ServiceCreateOrConnectWithoutProjectInput
    upsert?: ProjectS3ServiceUpsertWithoutProjectInput
    disconnect?: ProjectS3ServiceWhereInput | boolean
    delete?: ProjectS3ServiceWhereInput | boolean
    connect?: ProjectS3ServiceWhereUniqueInput
    update?: XOR<XOR<ProjectS3ServiceUpdateToOneWithWhereWithoutProjectInput, ProjectS3ServiceUpdateWithoutProjectInput>, ProjectS3ServiceUncheckedUpdateWithoutProjectInput>
  }

  export type ProjectSandboxUncheckedUpdateOneWithoutProjectNestedInput = {
    create?: XOR<ProjectSandboxCreateWithoutProjectInput, ProjectSandboxUncheckedCreateWithoutProjectInput>
    connectOrCreate?: ProjectSandboxCreateOrConnectWithoutProjectInput
    upsert?: ProjectSandboxUpsertWithoutProjectInput
    disconnect?: ProjectSandboxWhereInput | boolean
    delete?: ProjectSandboxWhereInput | boolean
    connect?: ProjectSandboxWhereUniqueInput
    update?: XOR<XOR<ProjectSandboxUpdateToOneWithWhereWithoutProjectInput, ProjectSandboxUpdateWithoutProjectInput>, ProjectSandboxUncheckedUpdateWithoutProjectInput>
  }

  export type ProjectCreateNestedManyWithoutUserInput = {
    create?: XOR<ProjectCreateWithoutUserInput, ProjectUncheckedCreateWithoutUserInput> | ProjectCreateWithoutUserInput[] | ProjectUncheckedCreateWithoutUserInput[]
    connectOrCreate?: ProjectCreateOrConnectWithoutUserInput | ProjectCreateOrConnectWithoutUserInput[]
    createMany?: ProjectCreateManyUserInputEnvelope
    connect?: ProjectWhereUniqueInput | ProjectWhereUniqueInput[]
  }

  export type ProjectUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<ProjectCreateWithoutUserInput, ProjectUncheckedCreateWithoutUserInput> | ProjectCreateWithoutUserInput[] | ProjectUncheckedCreateWithoutUserInput[]
    connectOrCreate?: ProjectCreateOrConnectWithoutUserInput | ProjectCreateOrConnectWithoutUserInput[]
    createMany?: ProjectCreateManyUserInputEnvelope
    connect?: ProjectWhereUniqueInput | ProjectWhereUniqueInput[]
  }

  export type ProjectUpdateManyWithoutUserNestedInput = {
    create?: XOR<ProjectCreateWithoutUserInput, ProjectUncheckedCreateWithoutUserInput> | ProjectCreateWithoutUserInput[] | ProjectUncheckedCreateWithoutUserInput[]
    connectOrCreate?: ProjectCreateOrConnectWithoutUserInput | ProjectCreateOrConnectWithoutUserInput[]
    upsert?: ProjectUpsertWithWhereUniqueWithoutUserInput | ProjectUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: ProjectCreateManyUserInputEnvelope
    set?: ProjectWhereUniqueInput | ProjectWhereUniqueInput[]
    disconnect?: ProjectWhereUniqueInput | ProjectWhereUniqueInput[]
    delete?: ProjectWhereUniqueInput | ProjectWhereUniqueInput[]
    connect?: ProjectWhereUniqueInput | ProjectWhereUniqueInput[]
    update?: ProjectUpdateWithWhereUniqueWithoutUserInput | ProjectUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: ProjectUpdateManyWithWhereWithoutUserInput | ProjectUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: ProjectScalarWhereInput | ProjectScalarWhereInput[]
  }

  export type ProjectUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<ProjectCreateWithoutUserInput, ProjectUncheckedCreateWithoutUserInput> | ProjectCreateWithoutUserInput[] | ProjectUncheckedCreateWithoutUserInput[]
    connectOrCreate?: ProjectCreateOrConnectWithoutUserInput | ProjectCreateOrConnectWithoutUserInput[]
    upsert?: ProjectUpsertWithWhereUniqueWithoutUserInput | ProjectUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: ProjectCreateManyUserInputEnvelope
    set?: ProjectWhereUniqueInput | ProjectWhereUniqueInput[]
    disconnect?: ProjectWhereUniqueInput | ProjectWhereUniqueInput[]
    delete?: ProjectWhereUniqueInput | ProjectWhereUniqueInput[]
    connect?: ProjectWhereUniqueInput | ProjectWhereUniqueInput[]
    update?: ProjectUpdateWithWhereUniqueWithoutUserInput | ProjectUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: ProjectUpdateManyWithWhereWithoutUserInput | ProjectUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: ProjectScalarWhereInput | ProjectScalarWhereInput[]
  }

  export type ProjectCreateNestedOneWithoutFileVersionsInput = {
    create?: XOR<ProjectCreateWithoutFileVersionsInput, ProjectUncheckedCreateWithoutFileVersionsInput>
    connectOrCreate?: ProjectCreateOrConnectWithoutFileVersionsInput
    connect?: ProjectWhereUniqueInput
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type ProjectUpdateOneRequiredWithoutFileVersionsNestedInput = {
    create?: XOR<ProjectCreateWithoutFileVersionsInput, ProjectUncheckedCreateWithoutFileVersionsInput>
    connectOrCreate?: ProjectCreateOrConnectWithoutFileVersionsInput
    upsert?: ProjectUpsertWithoutFileVersionsInput
    connect?: ProjectWhereUniqueInput
    update?: XOR<XOR<ProjectUpdateToOneWithWhereWithoutFileVersionsInput, ProjectUpdateWithoutFileVersionsInput>, ProjectUncheckedUpdateWithoutFileVersionsInput>
  }

  export type ProjectCreateNestedOneWithoutProjectChatMessagesInput = {
    create?: XOR<ProjectCreateWithoutProjectChatMessagesInput, ProjectUncheckedCreateWithoutProjectChatMessagesInput>
    connectOrCreate?: ProjectCreateOrConnectWithoutProjectChatMessagesInput
    connect?: ProjectWhereUniqueInput
  }

  export type EnumMessageRoleFieldUpdateOperationsInput = {
    set?: $Enums.MessageRole
  }

  export type EnumMessageTypeFieldUpdateOperationsInput = {
    set?: $Enums.MessageType
  }

  export type ProjectUpdateOneRequiredWithoutProjectChatMessagesNestedInput = {
    create?: XOR<ProjectCreateWithoutProjectChatMessagesInput, ProjectUncheckedCreateWithoutProjectChatMessagesInput>
    connectOrCreate?: ProjectCreateOrConnectWithoutProjectChatMessagesInput
    upsert?: ProjectUpsertWithoutProjectChatMessagesInput
    connect?: ProjectWhereUniqueInput
    update?: XOR<XOR<ProjectUpdateToOneWithWhereWithoutProjectChatMessagesInput, ProjectUpdateWithoutProjectChatMessagesInput>, ProjectUncheckedUpdateWithoutProjectChatMessagesInput>
  }

  export type ProjectCreateNestedOneWithoutProjectDBInput = {
    create?: XOR<ProjectCreateWithoutProjectDBInput, ProjectUncheckedCreateWithoutProjectDBInput>
    connectOrCreate?: ProjectCreateOrConnectWithoutProjectDBInput
    connect?: ProjectWhereUniqueInput
  }

  export type BoolFieldUpdateOperationsInput = {
    set?: boolean
  }

  export type ProjectUpdateOneRequiredWithoutProjectDBNestedInput = {
    create?: XOR<ProjectCreateWithoutProjectDBInput, ProjectUncheckedCreateWithoutProjectDBInput>
    connectOrCreate?: ProjectCreateOrConnectWithoutProjectDBInput
    upsert?: ProjectUpsertWithoutProjectDBInput
    connect?: ProjectWhereUniqueInput
    update?: XOR<XOR<ProjectUpdateToOneWithWhereWithoutProjectDBInput, ProjectUpdateWithoutProjectDBInput>, ProjectUncheckedUpdateWithoutProjectDBInput>
  }

  export type ProjectCreateNestedOneWithoutProjectS3ServiceInput = {
    create?: XOR<ProjectCreateWithoutProjectS3ServiceInput, ProjectUncheckedCreateWithoutProjectS3ServiceInput>
    connectOrCreate?: ProjectCreateOrConnectWithoutProjectS3ServiceInput
    connect?: ProjectWhereUniqueInput
  }

  export type ProjectUpdateOneRequiredWithoutProjectS3ServiceNestedInput = {
    create?: XOR<ProjectCreateWithoutProjectS3ServiceInput, ProjectUncheckedCreateWithoutProjectS3ServiceInput>
    connectOrCreate?: ProjectCreateOrConnectWithoutProjectS3ServiceInput
    upsert?: ProjectUpsertWithoutProjectS3ServiceInput
    connect?: ProjectWhereUniqueInput
    update?: XOR<XOR<ProjectUpdateToOneWithWhereWithoutProjectS3ServiceInput, ProjectUpdateWithoutProjectS3ServiceInput>, ProjectUncheckedUpdateWithoutProjectS3ServiceInput>
  }

  export type ProjectCreateNestedOneWithoutProjectSandboxInput = {
    create?: XOR<ProjectCreateWithoutProjectSandboxInput, ProjectUncheckedCreateWithoutProjectSandboxInput>
    connectOrCreate?: ProjectCreateOrConnectWithoutProjectSandboxInput
    connect?: ProjectWhereUniqueInput
  }

  export type EnumSandboxStatusFieldUpdateOperationsInput = {
    set?: $Enums.SandboxStatus
  }

  export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null
  }

  export type ProjectUpdateOneRequiredWithoutProjectSandboxNestedInput = {
    create?: XOR<ProjectCreateWithoutProjectSandboxInput, ProjectUncheckedCreateWithoutProjectSandboxInput>
    connectOrCreate?: ProjectCreateOrConnectWithoutProjectSandboxInput
    upsert?: ProjectUpsertWithoutProjectSandboxInput
    connect?: ProjectWhereUniqueInput
    update?: XOR<XOR<ProjectUpdateToOneWithWhereWithoutProjectSandboxInput, ProjectUpdateWithoutProjectSandboxInput>, ProjectUncheckedUpdateWithoutProjectSandboxInput>
  }

  export type NullableBytesFieldUpdateOperationsInput = {
    set?: Buffer | null
  }

  export type BytesFieldUpdateOperationsInput = {
    set?: Buffer
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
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
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }
  export type NestedJsonNullableFilter<$PrismaModel = never> = 
    | PatchUndefined<
        Either<Required<NestedJsonNullableFilterBase<$PrismaModel>>, Exclude<keyof Required<NestedJsonNullableFilterBase<$PrismaModel>>, 'path'>>,
        Required<NestedJsonNullableFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<NestedJsonNullableFilterBase<$PrismaModel>>, 'path'>>

  export type NestedJsonNullableFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type NestedEnumMessageRoleFilter<$PrismaModel = never> = {
    equals?: $Enums.MessageRole | EnumMessageRoleFieldRefInput<$PrismaModel>
    in?: $Enums.MessageRole[] | ListEnumMessageRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.MessageRole[] | ListEnumMessageRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumMessageRoleFilter<$PrismaModel> | $Enums.MessageRole
  }

  export type NestedEnumMessageTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.MessageType | EnumMessageTypeFieldRefInput<$PrismaModel>
    in?: $Enums.MessageType[] | ListEnumMessageTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.MessageType[] | ListEnumMessageTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumMessageTypeFilter<$PrismaModel> | $Enums.MessageType
  }

  export type NestedEnumMessageRoleWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.MessageRole | EnumMessageRoleFieldRefInput<$PrismaModel>
    in?: $Enums.MessageRole[] | ListEnumMessageRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.MessageRole[] | ListEnumMessageRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumMessageRoleWithAggregatesFilter<$PrismaModel> | $Enums.MessageRole
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumMessageRoleFilter<$PrismaModel>
    _max?: NestedEnumMessageRoleFilter<$PrismaModel>
  }

  export type NestedEnumMessageTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.MessageType | EnumMessageTypeFieldRefInput<$PrismaModel>
    in?: $Enums.MessageType[] | ListEnumMessageTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.MessageType[] | ListEnumMessageTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumMessageTypeWithAggregatesFilter<$PrismaModel> | $Enums.MessageType
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumMessageTypeFilter<$PrismaModel>
    _max?: NestedEnumMessageTypeFilter<$PrismaModel>
  }

  export type NestedBoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type NestedBoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type NestedEnumSandboxStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.SandboxStatus | EnumSandboxStatusFieldRefInput<$PrismaModel>
    in?: $Enums.SandboxStatus[] | ListEnumSandboxStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.SandboxStatus[] | ListEnumSandboxStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumSandboxStatusFilter<$PrismaModel> | $Enums.SandboxStatus
  }

  export type NestedDateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type NestedEnumSandboxStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.SandboxStatus | EnumSandboxStatusFieldRefInput<$PrismaModel>
    in?: $Enums.SandboxStatus[] | ListEnumSandboxStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.SandboxStatus[] | ListEnumSandboxStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumSandboxStatusWithAggregatesFilter<$PrismaModel> | $Enums.SandboxStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumSandboxStatusFilter<$PrismaModel>
    _max?: NestedEnumSandboxStatusFilter<$PrismaModel>
  }

  export type NestedDateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type NestedBytesNullableFilter<$PrismaModel = never> = {
    equals?: Buffer | BytesFieldRefInput<$PrismaModel> | null
    in?: Buffer[] | ListBytesFieldRefInput<$PrismaModel> | null
    notIn?: Buffer[] | ListBytesFieldRefInput<$PrismaModel> | null
    not?: NestedBytesNullableFilter<$PrismaModel> | Buffer | null
  }

  export type NestedBytesNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Buffer | BytesFieldRefInput<$PrismaModel> | null
    in?: Buffer[] | ListBytesFieldRefInput<$PrismaModel> | null
    notIn?: Buffer[] | ListBytesFieldRefInput<$PrismaModel> | null
    not?: NestedBytesNullableWithAggregatesFilter<$PrismaModel> | Buffer | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedBytesNullableFilter<$PrismaModel>
    _max?: NestedBytesNullableFilter<$PrismaModel>
  }

  export type NestedBytesFilter<$PrismaModel = never> = {
    equals?: Buffer | BytesFieldRefInput<$PrismaModel>
    in?: Buffer[] | ListBytesFieldRefInput<$PrismaModel>
    notIn?: Buffer[] | ListBytesFieldRefInput<$PrismaModel>
    not?: NestedBytesFilter<$PrismaModel> | Buffer
  }

  export type NestedBytesWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Buffer | BytesFieldRefInput<$PrismaModel>
    in?: Buffer[] | ListBytesFieldRefInput<$PrismaModel>
    notIn?: Buffer[] | ListBytesFieldRefInput<$PrismaModel>
    not?: NestedBytesWithAggregatesFilter<$PrismaModel> | Buffer
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBytesFilter<$PrismaModel>
    _max?: NestedBytesFilter<$PrismaModel>
  }
  export type NestedJsonFilter<$PrismaModel = never> = 
    | PatchUndefined<
        Either<Required<NestedJsonFilterBase<$PrismaModel>>, Exclude<keyof Required<NestedJsonFilterBase<$PrismaModel>>, 'path'>>,
        Required<NestedJsonFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<NestedJsonFilterBase<$PrismaModel>>, 'path'>>

  export type NestedJsonFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type FileVersionCreateWithoutProjectInput = {
    id?: string
    versionNumber: number
    s3Path: string
    filesManifest?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
  }

  export type FileVersionUncheckedCreateWithoutProjectInput = {
    id?: string
    versionNumber: number
    s3Path: string
    filesManifest?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
  }

  export type FileVersionCreateOrConnectWithoutProjectInput = {
    where: FileVersionWhereUniqueInput
    create: XOR<FileVersionCreateWithoutProjectInput, FileVersionUncheckedCreateWithoutProjectInput>
  }

  export type FileVersionCreateManyProjectInputEnvelope = {
    data: FileVersionCreateManyProjectInput | FileVersionCreateManyProjectInput[]
    skipDuplicates?: boolean
  }

  export type UserCreateWithoutProjectsInput = {
    id?: string
    clerkId: string
  }

  export type UserUncheckedCreateWithoutProjectsInput = {
    id?: string
    clerkId: string
  }

  export type UserCreateOrConnectWithoutProjectsInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutProjectsInput, UserUncheckedCreateWithoutProjectsInput>
  }

  export type ProjectChatMessagesCreateWithoutProjectInput = {
    id?: string
    message: string
    role: $Enums.MessageRole
    type?: $Enums.MessageType
    createdAt?: Date | string
    updatedAt: Date | string
  }

  export type ProjectChatMessagesUncheckedCreateWithoutProjectInput = {
    id?: string
    message: string
    role: $Enums.MessageRole
    type?: $Enums.MessageType
    createdAt?: Date | string
    updatedAt: Date | string
  }

  export type ProjectChatMessagesCreateOrConnectWithoutProjectInput = {
    where: ProjectChatMessagesWhereUniqueInput
    create: XOR<ProjectChatMessagesCreateWithoutProjectInput, ProjectChatMessagesUncheckedCreateWithoutProjectInput>
  }

  export type ProjectChatMessagesCreateManyProjectInputEnvelope = {
    data: ProjectChatMessagesCreateManyProjectInput | ProjectChatMessagesCreateManyProjectInput[]
    skipDuplicates?: boolean
  }

  export type ProjectDBCreateWithoutProjectInput = {
    id: string
    dbProvider?: string
    dbUrl: string
    isSchemaSynced?: boolean
    createdAt?: Date | string
    updatedAt: Date | string
  }

  export type ProjectDBUncheckedCreateWithoutProjectInput = {
    id: string
    dbProvider?: string
    dbUrl: string
    isSchemaSynced?: boolean
    createdAt?: Date | string
    updatedAt: Date | string
  }

  export type ProjectDBCreateOrConnectWithoutProjectInput = {
    where: ProjectDBWhereUniqueInput
    create: XOR<ProjectDBCreateWithoutProjectInput, ProjectDBUncheckedCreateWithoutProjectInput>
  }

  export type ProjectS3ServiceCreateWithoutProjectInput = {
    id?: string
    s3BucketPath: string
    lastGoodVersion?: number
    hasInitialSync?: boolean
    createdAt?: Date | string
    updatedAt: Date | string
    latestVersion: number
  }

  export type ProjectS3ServiceUncheckedCreateWithoutProjectInput = {
    id?: string
    s3BucketPath: string
    lastGoodVersion?: number
    hasInitialSync?: boolean
    createdAt?: Date | string
    updatedAt: Date | string
    latestVersion: number
  }

  export type ProjectS3ServiceCreateOrConnectWithoutProjectInput = {
    where: ProjectS3ServiceWhereUniqueInput
    create: XOR<ProjectS3ServiceCreateWithoutProjectInput, ProjectS3ServiceUncheckedCreateWithoutProjectInput>
  }

  export type ProjectSandboxCreateWithoutProjectInput = {
    id?: string
    sandboxId: string
    sandboxStatus?: $Enums.SandboxStatus
    sandboxCreatedAt?: Date | string | null
    sandboxExpiresAt?: Date | string | null
    sandboxTemplateId?: string
    createdAt?: Date | string
    updatedAt: Date | string
  }

  export type ProjectSandboxUncheckedCreateWithoutProjectInput = {
    id?: string
    sandboxId: string
    sandboxStatus?: $Enums.SandboxStatus
    sandboxCreatedAt?: Date | string | null
    sandboxExpiresAt?: Date | string | null
    sandboxTemplateId?: string
    createdAt?: Date | string
    updatedAt: Date | string
  }

  export type ProjectSandboxCreateOrConnectWithoutProjectInput = {
    where: ProjectSandboxWhereUniqueInput
    create: XOR<ProjectSandboxCreateWithoutProjectInput, ProjectSandboxUncheckedCreateWithoutProjectInput>
  }

  export type FileVersionUpsertWithWhereUniqueWithoutProjectInput = {
    where: FileVersionWhereUniqueInput
    update: XOR<FileVersionUpdateWithoutProjectInput, FileVersionUncheckedUpdateWithoutProjectInput>
    create: XOR<FileVersionCreateWithoutProjectInput, FileVersionUncheckedCreateWithoutProjectInput>
  }

  export type FileVersionUpdateWithWhereUniqueWithoutProjectInput = {
    where: FileVersionWhereUniqueInput
    data: XOR<FileVersionUpdateWithoutProjectInput, FileVersionUncheckedUpdateWithoutProjectInput>
  }

  export type FileVersionUpdateManyWithWhereWithoutProjectInput = {
    where: FileVersionScalarWhereInput
    data: XOR<FileVersionUpdateManyMutationInput, FileVersionUncheckedUpdateManyWithoutProjectInput>
  }

  export type FileVersionScalarWhereInput = {
    AND?: FileVersionScalarWhereInput | FileVersionScalarWhereInput[]
    OR?: FileVersionScalarWhereInput[]
    NOT?: FileVersionScalarWhereInput | FileVersionScalarWhereInput[]
    id?: StringFilter<"FileVersion"> | string
    projectId?: StringFilter<"FileVersion"> | string
    versionNumber?: IntFilter<"FileVersion"> | number
    s3Path?: StringFilter<"FileVersion"> | string
    filesManifest?: JsonNullableFilter<"FileVersion">
    createdAt?: DateTimeFilter<"FileVersion"> | Date | string
  }

  export type UserUpsertWithoutProjectsInput = {
    update: XOR<UserUpdateWithoutProjectsInput, UserUncheckedUpdateWithoutProjectsInput>
    create: XOR<UserCreateWithoutProjectsInput, UserUncheckedCreateWithoutProjectsInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutProjectsInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutProjectsInput, UserUncheckedUpdateWithoutProjectsInput>
  }

  export type UserUpdateWithoutProjectsInput = {
    id?: StringFieldUpdateOperationsInput | string
    clerkId?: StringFieldUpdateOperationsInput | string
  }

  export type UserUncheckedUpdateWithoutProjectsInput = {
    id?: StringFieldUpdateOperationsInput | string
    clerkId?: StringFieldUpdateOperationsInput | string
  }

  export type ProjectChatMessagesUpsertWithWhereUniqueWithoutProjectInput = {
    where: ProjectChatMessagesWhereUniqueInput
    update: XOR<ProjectChatMessagesUpdateWithoutProjectInput, ProjectChatMessagesUncheckedUpdateWithoutProjectInput>
    create: XOR<ProjectChatMessagesCreateWithoutProjectInput, ProjectChatMessagesUncheckedCreateWithoutProjectInput>
  }

  export type ProjectChatMessagesUpdateWithWhereUniqueWithoutProjectInput = {
    where: ProjectChatMessagesWhereUniqueInput
    data: XOR<ProjectChatMessagesUpdateWithoutProjectInput, ProjectChatMessagesUncheckedUpdateWithoutProjectInput>
  }

  export type ProjectChatMessagesUpdateManyWithWhereWithoutProjectInput = {
    where: ProjectChatMessagesScalarWhereInput
    data: XOR<ProjectChatMessagesUpdateManyMutationInput, ProjectChatMessagesUncheckedUpdateManyWithoutProjectInput>
  }

  export type ProjectChatMessagesScalarWhereInput = {
    AND?: ProjectChatMessagesScalarWhereInput | ProjectChatMessagesScalarWhereInput[]
    OR?: ProjectChatMessagesScalarWhereInput[]
    NOT?: ProjectChatMessagesScalarWhereInput | ProjectChatMessagesScalarWhereInput[]
    id?: StringFilter<"ProjectChatMessages"> | string
    message?: StringFilter<"ProjectChatMessages"> | string
    role?: EnumMessageRoleFilter<"ProjectChatMessages"> | $Enums.MessageRole
    type?: EnumMessageTypeFilter<"ProjectChatMessages"> | $Enums.MessageType
    projectId?: StringFilter<"ProjectChatMessages"> | string
    createdAt?: DateTimeFilter<"ProjectChatMessages"> | Date | string
    updatedAt?: DateTimeFilter<"ProjectChatMessages"> | Date | string
  }

  export type ProjectDBUpsertWithoutProjectInput = {
    update: XOR<ProjectDBUpdateWithoutProjectInput, ProjectDBUncheckedUpdateWithoutProjectInput>
    create: XOR<ProjectDBCreateWithoutProjectInput, ProjectDBUncheckedCreateWithoutProjectInput>
    where?: ProjectDBWhereInput
  }

  export type ProjectDBUpdateToOneWithWhereWithoutProjectInput = {
    where?: ProjectDBWhereInput
    data: XOR<ProjectDBUpdateWithoutProjectInput, ProjectDBUncheckedUpdateWithoutProjectInput>
  }

  export type ProjectDBUpdateWithoutProjectInput = {
    id?: StringFieldUpdateOperationsInput | string
    dbProvider?: StringFieldUpdateOperationsInput | string
    dbUrl?: StringFieldUpdateOperationsInput | string
    isSchemaSynced?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProjectDBUncheckedUpdateWithoutProjectInput = {
    id?: StringFieldUpdateOperationsInput | string
    dbProvider?: StringFieldUpdateOperationsInput | string
    dbUrl?: StringFieldUpdateOperationsInput | string
    isSchemaSynced?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProjectS3ServiceUpsertWithoutProjectInput = {
    update: XOR<ProjectS3ServiceUpdateWithoutProjectInput, ProjectS3ServiceUncheckedUpdateWithoutProjectInput>
    create: XOR<ProjectS3ServiceCreateWithoutProjectInput, ProjectS3ServiceUncheckedCreateWithoutProjectInput>
    where?: ProjectS3ServiceWhereInput
  }

  export type ProjectS3ServiceUpdateToOneWithWhereWithoutProjectInput = {
    where?: ProjectS3ServiceWhereInput
    data: XOR<ProjectS3ServiceUpdateWithoutProjectInput, ProjectS3ServiceUncheckedUpdateWithoutProjectInput>
  }

  export type ProjectS3ServiceUpdateWithoutProjectInput = {
    id?: StringFieldUpdateOperationsInput | string
    s3BucketPath?: StringFieldUpdateOperationsInput | string
    lastGoodVersion?: IntFieldUpdateOperationsInput | number
    hasInitialSync?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    latestVersion?: IntFieldUpdateOperationsInput | number
  }

  export type ProjectS3ServiceUncheckedUpdateWithoutProjectInput = {
    id?: StringFieldUpdateOperationsInput | string
    s3BucketPath?: StringFieldUpdateOperationsInput | string
    lastGoodVersion?: IntFieldUpdateOperationsInput | number
    hasInitialSync?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    latestVersion?: IntFieldUpdateOperationsInput | number
  }

  export type ProjectSandboxUpsertWithoutProjectInput = {
    update: XOR<ProjectSandboxUpdateWithoutProjectInput, ProjectSandboxUncheckedUpdateWithoutProjectInput>
    create: XOR<ProjectSandboxCreateWithoutProjectInput, ProjectSandboxUncheckedCreateWithoutProjectInput>
    where?: ProjectSandboxWhereInput
  }

  export type ProjectSandboxUpdateToOneWithWhereWithoutProjectInput = {
    where?: ProjectSandboxWhereInput
    data: XOR<ProjectSandboxUpdateWithoutProjectInput, ProjectSandboxUncheckedUpdateWithoutProjectInput>
  }

  export type ProjectSandboxUpdateWithoutProjectInput = {
    id?: StringFieldUpdateOperationsInput | string
    sandboxId?: StringFieldUpdateOperationsInput | string
    sandboxStatus?: EnumSandboxStatusFieldUpdateOperationsInput | $Enums.SandboxStatus
    sandboxCreatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    sandboxExpiresAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    sandboxTemplateId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProjectSandboxUncheckedUpdateWithoutProjectInput = {
    id?: StringFieldUpdateOperationsInput | string
    sandboxId?: StringFieldUpdateOperationsInput | string
    sandboxStatus?: EnumSandboxStatusFieldUpdateOperationsInput | $Enums.SandboxStatus
    sandboxCreatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    sandboxExpiresAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    sandboxTemplateId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProjectCreateWithoutUserInput = {
    id?: string
    name: string
    createdAt?: Date | string
    updatedAt?: Date | string
    threadId?: string | null
    latestCheckpointId?: string | null
    fileVersions?: FileVersionCreateNestedManyWithoutProjectInput
    ProjectChatMessages?: ProjectChatMessagesCreateNestedManyWithoutProjectInput
    ProjectDB?: ProjectDBCreateNestedOneWithoutProjectInput
    ProjectS3Service?: ProjectS3ServiceCreateNestedOneWithoutProjectInput
    ProjectSandbox?: ProjectSandboxCreateNestedOneWithoutProjectInput
  }

  export type ProjectUncheckedCreateWithoutUserInput = {
    id?: string
    name: string
    createdAt?: Date | string
    updatedAt?: Date | string
    threadId?: string | null
    latestCheckpointId?: string | null
    fileVersions?: FileVersionUncheckedCreateNestedManyWithoutProjectInput
    ProjectChatMessages?: ProjectChatMessagesUncheckedCreateNestedManyWithoutProjectInput
    ProjectDB?: ProjectDBUncheckedCreateNestedOneWithoutProjectInput
    ProjectS3Service?: ProjectS3ServiceUncheckedCreateNestedOneWithoutProjectInput
    ProjectSandbox?: ProjectSandboxUncheckedCreateNestedOneWithoutProjectInput
  }

  export type ProjectCreateOrConnectWithoutUserInput = {
    where: ProjectWhereUniqueInput
    create: XOR<ProjectCreateWithoutUserInput, ProjectUncheckedCreateWithoutUserInput>
  }

  export type ProjectCreateManyUserInputEnvelope = {
    data: ProjectCreateManyUserInput | ProjectCreateManyUserInput[]
    skipDuplicates?: boolean
  }

  export type ProjectUpsertWithWhereUniqueWithoutUserInput = {
    where: ProjectWhereUniqueInput
    update: XOR<ProjectUpdateWithoutUserInput, ProjectUncheckedUpdateWithoutUserInput>
    create: XOR<ProjectCreateWithoutUserInput, ProjectUncheckedCreateWithoutUserInput>
  }

  export type ProjectUpdateWithWhereUniqueWithoutUserInput = {
    where: ProjectWhereUniqueInput
    data: XOR<ProjectUpdateWithoutUserInput, ProjectUncheckedUpdateWithoutUserInput>
  }

  export type ProjectUpdateManyWithWhereWithoutUserInput = {
    where: ProjectScalarWhereInput
    data: XOR<ProjectUpdateManyMutationInput, ProjectUncheckedUpdateManyWithoutUserInput>
  }

  export type ProjectScalarWhereInput = {
    AND?: ProjectScalarWhereInput | ProjectScalarWhereInput[]
    OR?: ProjectScalarWhereInput[]
    NOT?: ProjectScalarWhereInput | ProjectScalarWhereInput[]
    id?: StringFilter<"Project"> | string
    name?: StringFilter<"Project"> | string
    userId?: StringFilter<"Project"> | string
    createdAt?: DateTimeFilter<"Project"> | Date | string
    updatedAt?: DateTimeFilter<"Project"> | Date | string
    threadId?: StringNullableFilter<"Project"> | string | null
    latestCheckpointId?: StringNullableFilter<"Project"> | string | null
  }

  export type ProjectCreateWithoutFileVersionsInput = {
    id?: string
    name: string
    createdAt?: Date | string
    updatedAt?: Date | string
    threadId?: string | null
    latestCheckpointId?: string | null
    user: UserCreateNestedOneWithoutProjectsInput
    ProjectChatMessages?: ProjectChatMessagesCreateNestedManyWithoutProjectInput
    ProjectDB?: ProjectDBCreateNestedOneWithoutProjectInput
    ProjectS3Service?: ProjectS3ServiceCreateNestedOneWithoutProjectInput
    ProjectSandbox?: ProjectSandboxCreateNestedOneWithoutProjectInput
  }

  export type ProjectUncheckedCreateWithoutFileVersionsInput = {
    id?: string
    name: string
    userId: string
    createdAt?: Date | string
    updatedAt?: Date | string
    threadId?: string | null
    latestCheckpointId?: string | null
    ProjectChatMessages?: ProjectChatMessagesUncheckedCreateNestedManyWithoutProjectInput
    ProjectDB?: ProjectDBUncheckedCreateNestedOneWithoutProjectInput
    ProjectS3Service?: ProjectS3ServiceUncheckedCreateNestedOneWithoutProjectInput
    ProjectSandbox?: ProjectSandboxUncheckedCreateNestedOneWithoutProjectInput
  }

  export type ProjectCreateOrConnectWithoutFileVersionsInput = {
    where: ProjectWhereUniqueInput
    create: XOR<ProjectCreateWithoutFileVersionsInput, ProjectUncheckedCreateWithoutFileVersionsInput>
  }

  export type ProjectUpsertWithoutFileVersionsInput = {
    update: XOR<ProjectUpdateWithoutFileVersionsInput, ProjectUncheckedUpdateWithoutFileVersionsInput>
    create: XOR<ProjectCreateWithoutFileVersionsInput, ProjectUncheckedCreateWithoutFileVersionsInput>
    where?: ProjectWhereInput
  }

  export type ProjectUpdateToOneWithWhereWithoutFileVersionsInput = {
    where?: ProjectWhereInput
    data: XOR<ProjectUpdateWithoutFileVersionsInput, ProjectUncheckedUpdateWithoutFileVersionsInput>
  }

  export type ProjectUpdateWithoutFileVersionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    threadId?: NullableStringFieldUpdateOperationsInput | string | null
    latestCheckpointId?: NullableStringFieldUpdateOperationsInput | string | null
    user?: UserUpdateOneRequiredWithoutProjectsNestedInput
    ProjectChatMessages?: ProjectChatMessagesUpdateManyWithoutProjectNestedInput
    ProjectDB?: ProjectDBUpdateOneWithoutProjectNestedInput
    ProjectS3Service?: ProjectS3ServiceUpdateOneWithoutProjectNestedInput
    ProjectSandbox?: ProjectSandboxUpdateOneWithoutProjectNestedInput
  }

  export type ProjectUncheckedUpdateWithoutFileVersionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    threadId?: NullableStringFieldUpdateOperationsInput | string | null
    latestCheckpointId?: NullableStringFieldUpdateOperationsInput | string | null
    ProjectChatMessages?: ProjectChatMessagesUncheckedUpdateManyWithoutProjectNestedInput
    ProjectDB?: ProjectDBUncheckedUpdateOneWithoutProjectNestedInput
    ProjectS3Service?: ProjectS3ServiceUncheckedUpdateOneWithoutProjectNestedInput
    ProjectSandbox?: ProjectSandboxUncheckedUpdateOneWithoutProjectNestedInput
  }

  export type ProjectCreateWithoutProjectChatMessagesInput = {
    id?: string
    name: string
    createdAt?: Date | string
    updatedAt?: Date | string
    threadId?: string | null
    latestCheckpointId?: string | null
    fileVersions?: FileVersionCreateNestedManyWithoutProjectInput
    user: UserCreateNestedOneWithoutProjectsInput
    ProjectDB?: ProjectDBCreateNestedOneWithoutProjectInput
    ProjectS3Service?: ProjectS3ServiceCreateNestedOneWithoutProjectInput
    ProjectSandbox?: ProjectSandboxCreateNestedOneWithoutProjectInput
  }

  export type ProjectUncheckedCreateWithoutProjectChatMessagesInput = {
    id?: string
    name: string
    userId: string
    createdAt?: Date | string
    updatedAt?: Date | string
    threadId?: string | null
    latestCheckpointId?: string | null
    fileVersions?: FileVersionUncheckedCreateNestedManyWithoutProjectInput
    ProjectDB?: ProjectDBUncheckedCreateNestedOneWithoutProjectInput
    ProjectS3Service?: ProjectS3ServiceUncheckedCreateNestedOneWithoutProjectInput
    ProjectSandbox?: ProjectSandboxUncheckedCreateNestedOneWithoutProjectInput
  }

  export type ProjectCreateOrConnectWithoutProjectChatMessagesInput = {
    where: ProjectWhereUniqueInput
    create: XOR<ProjectCreateWithoutProjectChatMessagesInput, ProjectUncheckedCreateWithoutProjectChatMessagesInput>
  }

  export type ProjectUpsertWithoutProjectChatMessagesInput = {
    update: XOR<ProjectUpdateWithoutProjectChatMessagesInput, ProjectUncheckedUpdateWithoutProjectChatMessagesInput>
    create: XOR<ProjectCreateWithoutProjectChatMessagesInput, ProjectUncheckedCreateWithoutProjectChatMessagesInput>
    where?: ProjectWhereInput
  }

  export type ProjectUpdateToOneWithWhereWithoutProjectChatMessagesInput = {
    where?: ProjectWhereInput
    data: XOR<ProjectUpdateWithoutProjectChatMessagesInput, ProjectUncheckedUpdateWithoutProjectChatMessagesInput>
  }

  export type ProjectUpdateWithoutProjectChatMessagesInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    threadId?: NullableStringFieldUpdateOperationsInput | string | null
    latestCheckpointId?: NullableStringFieldUpdateOperationsInput | string | null
    fileVersions?: FileVersionUpdateManyWithoutProjectNestedInput
    user?: UserUpdateOneRequiredWithoutProjectsNestedInput
    ProjectDB?: ProjectDBUpdateOneWithoutProjectNestedInput
    ProjectS3Service?: ProjectS3ServiceUpdateOneWithoutProjectNestedInput
    ProjectSandbox?: ProjectSandboxUpdateOneWithoutProjectNestedInput
  }

  export type ProjectUncheckedUpdateWithoutProjectChatMessagesInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    threadId?: NullableStringFieldUpdateOperationsInput | string | null
    latestCheckpointId?: NullableStringFieldUpdateOperationsInput | string | null
    fileVersions?: FileVersionUncheckedUpdateManyWithoutProjectNestedInput
    ProjectDB?: ProjectDBUncheckedUpdateOneWithoutProjectNestedInput
    ProjectS3Service?: ProjectS3ServiceUncheckedUpdateOneWithoutProjectNestedInput
    ProjectSandbox?: ProjectSandboxUncheckedUpdateOneWithoutProjectNestedInput
  }

  export type ProjectCreateWithoutProjectDBInput = {
    id?: string
    name: string
    createdAt?: Date | string
    updatedAt?: Date | string
    threadId?: string | null
    latestCheckpointId?: string | null
    fileVersions?: FileVersionCreateNestedManyWithoutProjectInput
    user: UserCreateNestedOneWithoutProjectsInput
    ProjectChatMessages?: ProjectChatMessagesCreateNestedManyWithoutProjectInput
    ProjectS3Service?: ProjectS3ServiceCreateNestedOneWithoutProjectInput
    ProjectSandbox?: ProjectSandboxCreateNestedOneWithoutProjectInput
  }

  export type ProjectUncheckedCreateWithoutProjectDBInput = {
    id?: string
    name: string
    userId: string
    createdAt?: Date | string
    updatedAt?: Date | string
    threadId?: string | null
    latestCheckpointId?: string | null
    fileVersions?: FileVersionUncheckedCreateNestedManyWithoutProjectInput
    ProjectChatMessages?: ProjectChatMessagesUncheckedCreateNestedManyWithoutProjectInput
    ProjectS3Service?: ProjectS3ServiceUncheckedCreateNestedOneWithoutProjectInput
    ProjectSandbox?: ProjectSandboxUncheckedCreateNestedOneWithoutProjectInput
  }

  export type ProjectCreateOrConnectWithoutProjectDBInput = {
    where: ProjectWhereUniqueInput
    create: XOR<ProjectCreateWithoutProjectDBInput, ProjectUncheckedCreateWithoutProjectDBInput>
  }

  export type ProjectUpsertWithoutProjectDBInput = {
    update: XOR<ProjectUpdateWithoutProjectDBInput, ProjectUncheckedUpdateWithoutProjectDBInput>
    create: XOR<ProjectCreateWithoutProjectDBInput, ProjectUncheckedCreateWithoutProjectDBInput>
    where?: ProjectWhereInput
  }

  export type ProjectUpdateToOneWithWhereWithoutProjectDBInput = {
    where?: ProjectWhereInput
    data: XOR<ProjectUpdateWithoutProjectDBInput, ProjectUncheckedUpdateWithoutProjectDBInput>
  }

  export type ProjectUpdateWithoutProjectDBInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    threadId?: NullableStringFieldUpdateOperationsInput | string | null
    latestCheckpointId?: NullableStringFieldUpdateOperationsInput | string | null
    fileVersions?: FileVersionUpdateManyWithoutProjectNestedInput
    user?: UserUpdateOneRequiredWithoutProjectsNestedInput
    ProjectChatMessages?: ProjectChatMessagesUpdateManyWithoutProjectNestedInput
    ProjectS3Service?: ProjectS3ServiceUpdateOneWithoutProjectNestedInput
    ProjectSandbox?: ProjectSandboxUpdateOneWithoutProjectNestedInput
  }

  export type ProjectUncheckedUpdateWithoutProjectDBInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    threadId?: NullableStringFieldUpdateOperationsInput | string | null
    latestCheckpointId?: NullableStringFieldUpdateOperationsInput | string | null
    fileVersions?: FileVersionUncheckedUpdateManyWithoutProjectNestedInput
    ProjectChatMessages?: ProjectChatMessagesUncheckedUpdateManyWithoutProjectNestedInput
    ProjectS3Service?: ProjectS3ServiceUncheckedUpdateOneWithoutProjectNestedInput
    ProjectSandbox?: ProjectSandboxUncheckedUpdateOneWithoutProjectNestedInput
  }

  export type ProjectCreateWithoutProjectS3ServiceInput = {
    id?: string
    name: string
    createdAt?: Date | string
    updatedAt?: Date | string
    threadId?: string | null
    latestCheckpointId?: string | null
    fileVersions?: FileVersionCreateNestedManyWithoutProjectInput
    user: UserCreateNestedOneWithoutProjectsInput
    ProjectChatMessages?: ProjectChatMessagesCreateNestedManyWithoutProjectInput
    ProjectDB?: ProjectDBCreateNestedOneWithoutProjectInput
    ProjectSandbox?: ProjectSandboxCreateNestedOneWithoutProjectInput
  }

  export type ProjectUncheckedCreateWithoutProjectS3ServiceInput = {
    id?: string
    name: string
    userId: string
    createdAt?: Date | string
    updatedAt?: Date | string
    threadId?: string | null
    latestCheckpointId?: string | null
    fileVersions?: FileVersionUncheckedCreateNestedManyWithoutProjectInput
    ProjectChatMessages?: ProjectChatMessagesUncheckedCreateNestedManyWithoutProjectInput
    ProjectDB?: ProjectDBUncheckedCreateNestedOneWithoutProjectInput
    ProjectSandbox?: ProjectSandboxUncheckedCreateNestedOneWithoutProjectInput
  }

  export type ProjectCreateOrConnectWithoutProjectS3ServiceInput = {
    where: ProjectWhereUniqueInput
    create: XOR<ProjectCreateWithoutProjectS3ServiceInput, ProjectUncheckedCreateWithoutProjectS3ServiceInput>
  }

  export type ProjectUpsertWithoutProjectS3ServiceInput = {
    update: XOR<ProjectUpdateWithoutProjectS3ServiceInput, ProjectUncheckedUpdateWithoutProjectS3ServiceInput>
    create: XOR<ProjectCreateWithoutProjectS3ServiceInput, ProjectUncheckedCreateWithoutProjectS3ServiceInput>
    where?: ProjectWhereInput
  }

  export type ProjectUpdateToOneWithWhereWithoutProjectS3ServiceInput = {
    where?: ProjectWhereInput
    data: XOR<ProjectUpdateWithoutProjectS3ServiceInput, ProjectUncheckedUpdateWithoutProjectS3ServiceInput>
  }

  export type ProjectUpdateWithoutProjectS3ServiceInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    threadId?: NullableStringFieldUpdateOperationsInput | string | null
    latestCheckpointId?: NullableStringFieldUpdateOperationsInput | string | null
    fileVersions?: FileVersionUpdateManyWithoutProjectNestedInput
    user?: UserUpdateOneRequiredWithoutProjectsNestedInput
    ProjectChatMessages?: ProjectChatMessagesUpdateManyWithoutProjectNestedInput
    ProjectDB?: ProjectDBUpdateOneWithoutProjectNestedInput
    ProjectSandbox?: ProjectSandboxUpdateOneWithoutProjectNestedInput
  }

  export type ProjectUncheckedUpdateWithoutProjectS3ServiceInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    threadId?: NullableStringFieldUpdateOperationsInput | string | null
    latestCheckpointId?: NullableStringFieldUpdateOperationsInput | string | null
    fileVersions?: FileVersionUncheckedUpdateManyWithoutProjectNestedInput
    ProjectChatMessages?: ProjectChatMessagesUncheckedUpdateManyWithoutProjectNestedInput
    ProjectDB?: ProjectDBUncheckedUpdateOneWithoutProjectNestedInput
    ProjectSandbox?: ProjectSandboxUncheckedUpdateOneWithoutProjectNestedInput
  }

  export type ProjectCreateWithoutProjectSandboxInput = {
    id?: string
    name: string
    createdAt?: Date | string
    updatedAt?: Date | string
    threadId?: string | null
    latestCheckpointId?: string | null
    fileVersions?: FileVersionCreateNestedManyWithoutProjectInput
    user: UserCreateNestedOneWithoutProjectsInput
    ProjectChatMessages?: ProjectChatMessagesCreateNestedManyWithoutProjectInput
    ProjectDB?: ProjectDBCreateNestedOneWithoutProjectInput
    ProjectS3Service?: ProjectS3ServiceCreateNestedOneWithoutProjectInput
  }

  export type ProjectUncheckedCreateWithoutProjectSandboxInput = {
    id?: string
    name: string
    userId: string
    createdAt?: Date | string
    updatedAt?: Date | string
    threadId?: string | null
    latestCheckpointId?: string | null
    fileVersions?: FileVersionUncheckedCreateNestedManyWithoutProjectInput
    ProjectChatMessages?: ProjectChatMessagesUncheckedCreateNestedManyWithoutProjectInput
    ProjectDB?: ProjectDBUncheckedCreateNestedOneWithoutProjectInput
    ProjectS3Service?: ProjectS3ServiceUncheckedCreateNestedOneWithoutProjectInput
  }

  export type ProjectCreateOrConnectWithoutProjectSandboxInput = {
    where: ProjectWhereUniqueInput
    create: XOR<ProjectCreateWithoutProjectSandboxInput, ProjectUncheckedCreateWithoutProjectSandboxInput>
  }

  export type ProjectUpsertWithoutProjectSandboxInput = {
    update: XOR<ProjectUpdateWithoutProjectSandboxInput, ProjectUncheckedUpdateWithoutProjectSandboxInput>
    create: XOR<ProjectCreateWithoutProjectSandboxInput, ProjectUncheckedCreateWithoutProjectSandboxInput>
    where?: ProjectWhereInput
  }

  export type ProjectUpdateToOneWithWhereWithoutProjectSandboxInput = {
    where?: ProjectWhereInput
    data: XOR<ProjectUpdateWithoutProjectSandboxInput, ProjectUncheckedUpdateWithoutProjectSandboxInput>
  }

  export type ProjectUpdateWithoutProjectSandboxInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    threadId?: NullableStringFieldUpdateOperationsInput | string | null
    latestCheckpointId?: NullableStringFieldUpdateOperationsInput | string | null
    fileVersions?: FileVersionUpdateManyWithoutProjectNestedInput
    user?: UserUpdateOneRequiredWithoutProjectsNestedInput
    ProjectChatMessages?: ProjectChatMessagesUpdateManyWithoutProjectNestedInput
    ProjectDB?: ProjectDBUpdateOneWithoutProjectNestedInput
    ProjectS3Service?: ProjectS3ServiceUpdateOneWithoutProjectNestedInput
  }

  export type ProjectUncheckedUpdateWithoutProjectSandboxInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    threadId?: NullableStringFieldUpdateOperationsInput | string | null
    latestCheckpointId?: NullableStringFieldUpdateOperationsInput | string | null
    fileVersions?: FileVersionUncheckedUpdateManyWithoutProjectNestedInput
    ProjectChatMessages?: ProjectChatMessagesUncheckedUpdateManyWithoutProjectNestedInput
    ProjectDB?: ProjectDBUncheckedUpdateOneWithoutProjectNestedInput
    ProjectS3Service?: ProjectS3ServiceUncheckedUpdateOneWithoutProjectNestedInput
  }

  export type FileVersionCreateManyProjectInput = {
    id?: string
    versionNumber: number
    s3Path: string
    filesManifest?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
  }

  export type ProjectChatMessagesCreateManyProjectInput = {
    id?: string
    message: string
    role: $Enums.MessageRole
    type?: $Enums.MessageType
    createdAt?: Date | string
    updatedAt: Date | string
  }

  export type FileVersionUpdateWithoutProjectInput = {
    id?: StringFieldUpdateOperationsInput | string
    versionNumber?: IntFieldUpdateOperationsInput | number
    s3Path?: StringFieldUpdateOperationsInput | string
    filesManifest?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FileVersionUncheckedUpdateWithoutProjectInput = {
    id?: StringFieldUpdateOperationsInput | string
    versionNumber?: IntFieldUpdateOperationsInput | number
    s3Path?: StringFieldUpdateOperationsInput | string
    filesManifest?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FileVersionUncheckedUpdateManyWithoutProjectInput = {
    id?: StringFieldUpdateOperationsInput | string
    versionNumber?: IntFieldUpdateOperationsInput | number
    s3Path?: StringFieldUpdateOperationsInput | string
    filesManifest?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProjectChatMessagesUpdateWithoutProjectInput = {
    id?: StringFieldUpdateOperationsInput | string
    message?: StringFieldUpdateOperationsInput | string
    role?: EnumMessageRoleFieldUpdateOperationsInput | $Enums.MessageRole
    type?: EnumMessageTypeFieldUpdateOperationsInput | $Enums.MessageType
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProjectChatMessagesUncheckedUpdateWithoutProjectInput = {
    id?: StringFieldUpdateOperationsInput | string
    message?: StringFieldUpdateOperationsInput | string
    role?: EnumMessageRoleFieldUpdateOperationsInput | $Enums.MessageRole
    type?: EnumMessageTypeFieldUpdateOperationsInput | $Enums.MessageType
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProjectChatMessagesUncheckedUpdateManyWithoutProjectInput = {
    id?: StringFieldUpdateOperationsInput | string
    message?: StringFieldUpdateOperationsInput | string
    role?: EnumMessageRoleFieldUpdateOperationsInput | $Enums.MessageRole
    type?: EnumMessageTypeFieldUpdateOperationsInput | $Enums.MessageType
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProjectCreateManyUserInput = {
    id?: string
    name: string
    createdAt?: Date | string
    updatedAt?: Date | string
    threadId?: string | null
    latestCheckpointId?: string | null
  }

  export type ProjectUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    threadId?: NullableStringFieldUpdateOperationsInput | string | null
    latestCheckpointId?: NullableStringFieldUpdateOperationsInput | string | null
    fileVersions?: FileVersionUpdateManyWithoutProjectNestedInput
    ProjectChatMessages?: ProjectChatMessagesUpdateManyWithoutProjectNestedInput
    ProjectDB?: ProjectDBUpdateOneWithoutProjectNestedInput
    ProjectS3Service?: ProjectS3ServiceUpdateOneWithoutProjectNestedInput
    ProjectSandbox?: ProjectSandboxUpdateOneWithoutProjectNestedInput
  }

  export type ProjectUncheckedUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    threadId?: NullableStringFieldUpdateOperationsInput | string | null
    latestCheckpointId?: NullableStringFieldUpdateOperationsInput | string | null
    fileVersions?: FileVersionUncheckedUpdateManyWithoutProjectNestedInput
    ProjectChatMessages?: ProjectChatMessagesUncheckedUpdateManyWithoutProjectNestedInput
    ProjectDB?: ProjectDBUncheckedUpdateOneWithoutProjectNestedInput
    ProjectS3Service?: ProjectS3ServiceUncheckedUpdateOneWithoutProjectNestedInput
    ProjectSandbox?: ProjectSandboxUncheckedUpdateOneWithoutProjectNestedInput
  }

  export type ProjectUncheckedUpdateManyWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    threadId?: NullableStringFieldUpdateOperationsInput | string | null
    latestCheckpointId?: NullableStringFieldUpdateOperationsInput | string | null
  }



  /**
   * Aliases for legacy arg types
   */
    /**
     * @deprecated Use ProjectCountOutputTypeDefaultArgs instead
     */
    export type ProjectCountOutputTypeArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = ProjectCountOutputTypeDefaultArgs<ExtArgs>
    /**
     * @deprecated Use UserCountOutputTypeDefaultArgs instead
     */
    export type UserCountOutputTypeArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = UserCountOutputTypeDefaultArgs<ExtArgs>
    /**
     * @deprecated Use ProjectDefaultArgs instead
     */
    export type ProjectArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = ProjectDefaultArgs<ExtArgs>
    /**
     * @deprecated Use UserDefaultArgs instead
     */
    export type UserArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = UserDefaultArgs<ExtArgs>
    /**
     * @deprecated Use FileVersionDefaultArgs instead
     */
    export type FileVersionArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = FileVersionDefaultArgs<ExtArgs>
    /**
     * @deprecated Use ProjectChatMessagesDefaultArgs instead
     */
    export type ProjectChatMessagesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = ProjectChatMessagesDefaultArgs<ExtArgs>
    /**
     * @deprecated Use ProjectDBDefaultArgs instead
     */
    export type ProjectDBArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = ProjectDBDefaultArgs<ExtArgs>
    /**
     * @deprecated Use ProjectS3ServiceDefaultArgs instead
     */
    export type ProjectS3ServiceArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = ProjectS3ServiceDefaultArgs<ExtArgs>
    /**
     * @deprecated Use ProjectSandboxDefaultArgs instead
     */
    export type ProjectSandboxArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = ProjectSandboxDefaultArgs<ExtArgs>
    /**
     * @deprecated Use checkpoint_blobsDefaultArgs instead
     */
    export type checkpoint_blobsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = checkpoint_blobsDefaultArgs<ExtArgs>
    /**
     * @deprecated Use checkpoint_migrationsDefaultArgs instead
     */
    export type checkpoint_migrationsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = checkpoint_migrationsDefaultArgs<ExtArgs>
    /**
     * @deprecated Use checkpoint_writesDefaultArgs instead
     */
    export type checkpoint_writesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = checkpoint_writesDefaultArgs<ExtArgs>
    /**
     * @deprecated Use checkpointsDefaultArgs instead
     */
    export type checkpointsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = checkpointsDefaultArgs<ExtArgs>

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