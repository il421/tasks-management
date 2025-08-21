import { Button } from "./Button";

// eslint-disable-next-line import/no-default-export
export default { title: "Button" };

export const ButtonStory = () => {
  return (
    <div>
      <Button>Button</Button>
      <Button asLink>Link</Button>
    </div>
  );
};

ButtonStory.storyName = Button;
