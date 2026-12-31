import { registerRoot, Still } from "remotion";
import { sample, Thumbnail } from "./Thumbnail";
registerRoot(() => <Still id="Thumbnail" component={Thumbnail} width={1280} height={720} defaultProps={sample} />);
