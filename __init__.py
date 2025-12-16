import random

class RandomSeed:
    """
    A node that provides a random seed and a button to trigger the workflow.
    """
    @classmethod
    def INPUT_TYPES(s):
        return {
            "required": {
                "seed": ("INT", {"default": 0, "min": 0, "max": 0xffffffffffffffff}),
            }
        }

    RETURN_TYPES = ("INT",)
    RETURN_NAMES = ("seed",)
    FUNCTION = "get_seed"
    CATEGORY = "Utils/Seed"

    def get_seed(self, seed=0):
        return (seed,)

NODE_CLASS_MAPPINGS = {
    "RandomSeed": RandomSeed
}

NODE_DISPLAY_NAME_MAPPINGS = {
    "RandomSeed": "Random Seed"
}

WEB_DIRECTORY = "."