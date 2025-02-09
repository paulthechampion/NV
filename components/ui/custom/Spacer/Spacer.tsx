import React from "react";

import { Box } from "../../box";

export interface SpacerProps {
  size: number;
}

const Spacer: React.FC<SpacerProps> = ({ size }) => {
  return <Box style={{ height: size * 2 }} />;
};

export default Spacer;
