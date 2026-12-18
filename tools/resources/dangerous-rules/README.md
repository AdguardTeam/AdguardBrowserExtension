# Dangerous rules

This tool finds potentially dangerous script rules and `$replace` rules in filter lists.
It uses heuristics to select candidates and the TokenGuard (OpenAI-compatible) API to
assess them. So it shouldn't be run too often.

To use it, you need to get an API key and put it to the `TOKENGUARD_API_KEY` environment
variable, or to the `.env` file. You can view `.env.example` in the root of the repository.
