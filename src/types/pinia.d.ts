import "pinia";

declare module "pinia" {
  export interface DefineStoreOptionsBase<S, Store> {
    // pinia-plugin-persistedstate 옵션 타입을 넉넉하게 허용 (실무 안정형)
    persist?: boolean | {
      key?: string;
      storage?: Storage;
      paths?: string[];
      // 필요하면 옵션 더 확장 가능
    } | Array<{
      key?: string;
      storage?: Storage;
      paths?: string[];
    }>;
  }
}
