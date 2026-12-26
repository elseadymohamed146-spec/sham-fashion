import mod from "../../api/shop.js";
import { cf } from "../_cf.js";
export const onRequest = cf(mod.handler);
