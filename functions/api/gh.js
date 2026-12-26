import mod from "../../api/gh.js";
import { cf } from "../_cf.js";
export const onRequest = cf(mod.handler);
