// Direct MongoDB API client that communicates with the backend REST API

const API_BASE = import.meta.env.VITE_API_URL || import.meta.env.VITE_BACKEND_URL || '';

const getToken = () => {
  return localStorage.getItem('token');
};

const headersWithAuth = (extra = {}) => {
  const token = getToken();
  return {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...extra
  };
};

class FromBuilder {
  table: string;
  _selectCols: any = '*';
  _filters: any[] = [];
  _order: any = null;
  _method: string = 'GET';
  _body: any = null;
  _maybeSingle = false;
  _options: any = null;

  constructor(table: string) {
    this.table = table;
  }

  select(cols?: any, options?: any) {
    this._selectCols = cols || '*';
    this._options = options;
    return this;
  }

  order(column: string, opts: { ascending?: boolean } = { ascending: true }) {
    this._order = { column, ascending: !!opts.ascending };
    return this;
  }

  eq(field: string, value: any) {
    this._filters.push({ field, op: 'eq', value });
    return this;
  }

  maybeSingle() {
    this._maybeSingle = true;
    return this;
  }

  single() {
    // alias for maybeSingle to support code that calls .single()
    this._maybeSingle = true;
    return this;
  }

  update(payload: any) {
    this._method = 'PATCH';
    this._body = payload;
    return this;
  }

  insert(payload: any) {
    this._method = 'POST';
    this._body = payload;
    return this;
  }

  delete() {
    this._method = 'DELETE';
    return this;
  }

  // Execute the built query by calling backend REST endpoints
  async execute() {
    try {
      // Map table names to backend endpoints
      const tableToEndpoint: Record<string, string> = {
        blogs: '/api/blogs',
        forms: '/api/forms',
        service_pages: '/api/service-pages',
        service_templates: '/api/service-templates',
        user_roles: '/api/user-roles'
      };

      const endpoint = tableToEndpoint[this.table] || `/api/${this.table}`;

      // Handle count/head option used in dashboard
      if (this._options && this._options.count === 'exact' && this._options.head === true) {
        // Use backend pagination to get total count
        const url = `${API_BASE}${endpoint}?limit=1&page=1`;
        const res = await fetch(url, { headers: headersWithAuth() });
        const json = await res.json();
        return { count: json?.data?.pagination?.total || 0, data: null };
      }

      // GET requests
      if (this._method === 'GET') {
        const params = new URLSearchParams();
        if (this._order) {
          params.set('orderBy', this._order.column);
          params.set('orderDir', this._order.ascending ? 'asc' : 'desc');
        }
        // apply basic filters (only eq supported)
        // if requesting a single service page by slug, use public endpoint for published pages
        if (this.table === 'service_pages') {
          const slugFilter = this._filters.find((f) => f.field === 'slug' && f.op === 'eq');
          const statusFilter = this._filters.find((f) => f.field === 'status' && f.op === 'eq');
          if (slugFilter && statusFilter?.value === 'published') {
            // Use public endpoint for published pages
            const slugVal = encodeURIComponent(slugFilter.value);
            const slugUrl = `${API_BASE}/api/services/${slugVal}`;
            const res = await fetch(slugUrl);
            const json = await res.json();
            if (!res.ok) return { data: null, error: { message: json.message || 'Request failed' } };
            return { data: json?.data?.servicePage || json?.data || null, error: null };
          } else if (slugFilter) {
            // Use admin endpoint for non-published or when status not specified
            const slugVal = encodeURIComponent(slugFilter.value);
            const slugUrl = `${API_BASE}${endpoint}/slug/${slugVal}`;
            const res = await fetch(slugUrl, { headers: headersWithAuth() });
            const json = await res.json();
            if (!res.ok) return { data: null, error: { message: json.message || 'Request failed' } };
            return { data: json?.data?.servicePage || json?.data || null, error: null };
          }
        }

        // If there's an id filter, call the backend GET /:id route
        const idFilter = this._filters.find((f) => (f.field === 'id' || f.field === '_id') && f.op === 'eq');
        if (idFilter) {
          const idVal = encodeURIComponent(idFilter.value);
          const idUrl = `${API_BASE}${endpoint}/${idVal}`;
          const res = await fetch(idUrl, { headers: headersWithAuth() });
          const json = await res.json();
          if (!res.ok) return { data: null, error: { message: json.message || 'Request failed' } };
          // backend returns { success: true, data: { servicePage } } or { data: { servicePage } }
          // normalize to data
          // Try common keys
          let item: any = json?.data?.servicePage || json?.data?.template || json?.data || json;
          if ((this.table === 'service_pages' || this.table === 'service_templates') && item) {
            item = { ...item, id: item.id || item._id };
          }
          return { data: item, error: null };
        }

        for (const f of this._filters) {
          if (f.op === 'eq') params.set(f.field, f.value);
        }

        const url = `${API_BASE}${endpoint}?${params.toString()}`;
        const res = await fetch(url, { headers: headersWithAuth() });
        const json = await res.json();

        if (!res.ok) return { data: null, error: { message: json.message || 'Request failed' } };

        // normalize response to { data, error }
        let data = json?.data?.blogs || json?.data?.forms || json?.data?.servicePages || json?.data?.serviceTemplates || json?.data || null;

        // If this is service_pages or service_templates, ensure each item has `id` mapped from `_id` for compatibility
        if ((this.table === 'service_pages' || this.table === 'service_templates') && data) {
          if (Array.isArray(data)) {
            data = data.map((d: any) => ({ ...d, id: d.id || d._id }));
          } else if (typeof data === 'object') {
            data = { ...data, id: data.id || data._id };
          }
        }

        return { data: data || [], error: null, count: json?.data?.pagination?.total };
      }

      // Non-GET: update/insert/delete
      // For update/delete we try to find id from filters
      const idFilter = this._filters.find((f) => f.field === 'id' || f.field === '_id');
      const id = idFilter ? idFilter.value : undefined;

      if ((this._method === 'PATCH' || this._method === 'DELETE') && !id) {
        // backend expects id in URL for update/delete
        return { data: null, error: { message: 'Missing id filter for update/delete' } };
      }

      let url = `${API_BASE}${endpoint}`;
      const fetchOptions: any = { headers: headersWithAuth() };

      if (this._method === 'POST') {
        fetchOptions.method = 'POST';
        fetchOptions.body = JSON.stringify(this._body);
      } else if (this._method === 'PATCH') {
        fetchOptions.method = 'PUT';
        fetchOptions.body = JSON.stringify(this._body);
        url = `${url}/${id}`;
      } else if (this._method === 'DELETE') {
        fetchOptions.method = 'DELETE';
        url = `${url}/${id}`;
      }

      const res = await fetch(url, fetchOptions);
      const json = await res.json();
      if (!res.ok) return { data: null, error: { message: json.message || 'Request failed' } };
      return { data: json.data || json, error: null };
    } catch (err: any) {
      return { data: null, error: { message: err.message } };
    }
  }

  then<TResult1 = { data: any; error: any }, TResult2 = never>(
    onfulfilled?: ((value: { data: any; error: any }) => TResult1 | PromiseLike<TResult1>) | null,
    onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | null
  ): Promise<TResult1 | TResult2> {
    return this.execute().then(onfulfilled, onrejected);
  }
}

export const api = {
  from(table: string) {
    return new FromBuilder(table);
  },
  storage: {
    from(_bucket: string) {
      return {
        async upload(_path: string, file: File) {
          try {
            const fd = new FormData();
            fd.append('file', file);

            const token = getToken();
            const res = await fetch(`${API_BASE}/api/uploads`, {
              method: 'POST',
              headers: token ? { Authorization: `Bearer ${token}` } : undefined,
              body: fd
            });
            const json = await res.json();
            if (!res.ok) return { error: json, data: null };
            return { error: null, data: json.data };
          } catch (err: any) {
            return { error: err };
          }
        },
        getPublicUrl(path: string) {
          return { data: { publicUrl: path } };
        }
      };
    }
  }
};
