import { StringLiteral } from "@babel/types";
import { MapLike } from "typescript";
import TSConfig from "../interfaces/TSConfig";
export default class ConfigCompiler {
    protected target: string;
    protected workSpace: string;
    constructor(target: string, workSpace: string);
    compile(source: StringLiteral, tsConfig: TSConfig): void;
    isInScope(tsConfig: TSConfig): boolean;
    checkRoots(tsConfig: TSConfig): boolean;
    protected createRelativeSourcePath(target: string, reference: string): string;
    getIncludes(tsConfig: TSConfig): Array<string> | null;
    getPaths(tsConfig: TSConfig): MapLike<Array<string>> | null;
    protected matchPatterns(path: string): boolean;
    get rel(): string;
}
