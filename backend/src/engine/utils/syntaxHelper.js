/**
 * Syntax Asking Helper
 * Deterministic – No guessing
 */

function requireSyntax(meta, requiredParams) {
  return {
    meta,
    summary: 'Additional information required',
    syntax_required: requiredParams.map(p => ({
      parameter: p.key,
      description: p.label,
      example: p.example
    })),
    instruction:
      'Please provide the above values in this format: parameter=value'
  };
}

module.exports = { requireSyntax };
