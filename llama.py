import os
import replicate
from dotenv import load_dotenv

load_dotenv()  # Load REPLICATE_API_TOKEN from .env
REPLICATE_API_TOKEN = os.getenv("REPLICATE_API_TOKEN")

replicate_client = replicate.Client(api_token=REPLICATE_API_TOKEN)

def generate_response(prompt):
    input = {
        "prompt": prompt,
        "max_new_tokens": 512,
        "prompt_template": "<|begin_of_text|><|start_header_id|>system<|end_header_id|>\n\nYou are a helpful assistant.<|eot_id|><|start_header_id|>user<|end_header_id|>\n\n{prompt}<|eot_id|><|start_header_id|>assistant<|end_header_id|>\n\n"
    }

    output = replicate_client.run(
        "meta/meta-llama-3-8b-instruct",
        input=input
    )
    
    return "".join(output)

if __name__ == "__main__":
    import sys
    prompt = sys.argv[1]
    response = generate_response(prompt)
    print(response)
