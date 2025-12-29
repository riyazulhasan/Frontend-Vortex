import { useState, useEffect, useCallback } from 'react';
import { vortexApi, MetaContract, HyperContract } from '@/lib/vortex-api-client';

export function useMetaContracts() {
  const [contracts, setContracts] = useState<MetaContract[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadContracts = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const contractsData = await vortexApi.getMetaContracts();
      setContracts(contractsData);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  const createContract = useCallback(async (contract: Omit<MetaContract, 'id' | 'createdAt' | 'updatedAt'>) => {
    try {
      setLoading(true);
      setError(null);
      const newContract = await vortexApi.createMetaContract(contract);
      setContracts(prev => [...prev, newContract]);
      return newContract;
    } catch (err: any) {
      setError(err.message);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const updateContract = useCallback(async (id: string, updates: Partial<MetaContract>) => {
    try {
      setLoading(true);
      setError(null);
      const updatedContract = await vortexApi.updateMetaContract(id, updates);
      setContracts(prev => prev.map(c => c.id === id ? updatedContract : c));
      return updatedContract;
    } catch (err: any) {
      setError(err.message);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const deleteContract = useCallback(async (id: string) => {
    try {
      setLoading(true);
      setError(null);
      await vortexApi.deleteMetaContract(id);
      setContracts(prev => prev.filter(c => c.id !== id));
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  const validateContract = useCallback(async (id: string, data: any) => {
    try {
      setLoading(true);
      setError(null);
      const result = await vortexApi.validateMetaContract(id, data);
      return result;
    } catch (err: any) {
      setError(err.message);
      return { valid: false, errors: [err.message] };
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadContracts();
  }, [loadContracts]);

  return {
    contracts,
    loading,
    error,
    loadContracts,
    createContract,
    updateContract,
    deleteContract,
    validateContract,
  };
}

export function useHyperContracts() {
  const [contracts, setContracts] = useState<HyperContract[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadContracts = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const contractsData = await vortexApi.getHyperContracts();
      setContracts(contractsData);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  const createContract = useCallback(async (contract: Omit<HyperContract, 'id' | 'createdAt' | 'updatedAt'>) => {
    try {
      setLoading(true);
      setError(null);
      const newContract = await vortexApi.createHyperContract(contract);
      setContracts(prev => [...prev, newContract]);
      return newContract;
    } catch (err: any) {
      setError(err.message);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const updateContract = useCallback(async (id: string, updates: Partial<HyperContract>) => {
    try {
      setLoading(true);
      setError(null);
      const updatedContract = await vortexApi.updateHyperContract(id, updates);
      setContracts(prev => prev.map(c => c.id === id ? updatedContract : c));
      return updatedContract;
    } catch (err: any) {
      setError(err.message);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const deleteContract = useCallback(async (id: string) => {
    try {
      setLoading(true);
      setError(null);
      await vortexApi.deleteHyperContract(id);
      setContracts(prev => prev.filter(c => c.id !== id));
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  const executeContract = useCallback(async (id: string, input: any) => {
    try {
      setLoading(true);
      setError(null);
      const result = await vortexApi.executeHyperContract(id, input);
      return result;
    } catch (err: any) {
      setError(err.message);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const validateContract = useCallback(async (id: string, data: any) => {
    try {
      setLoading(true);
      setError(null);
      const result = await vortexApi.validateHyperContract(id, data);
      return result;
    } catch (err: any) {
      setError(err.message);
      return { valid: false, errors: [err.message] };
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadContracts();
  }, [loadContracts]);

  return {
    contracts,
    loading,
    error,
    loadContracts,
    createContract,
    updateContract,
    deleteContract,
    executeContract,
    validateContract,
  };
}

export function useContractAnalytics() {
  const [analytics, setAnalytics] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadAnalytics = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const analyticsData = await vortexApi.getContractAnalytics();
      setAnalytics(analyticsData);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAnalytics();
  }, [loadAnalytics]);

  return {
    analytics,
    loading,
    error,
    loadAnalytics,
  };
}

export function useContract(contractId: string | null, type: 'meta' | 'hyper' = 'meta') {
  const [contract, setContract] = useState<MetaContract | HyperContract | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadContract = useCallback(async () => {
    if (!contractId) return;
    
    try {
      setLoading(true);
      setError(null);
      const contractData = type === 'meta' 
        ? await vortexApi.getMetaContract(contractId)
        : await vortexApi.getHyperContract(contractId);
      setContract(contractData);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [contractId, type]);

  useEffect(() => {
    loadContract();
  }, [loadContract]);

  return {
    contract,
    loading,
    error,
    refresh: loadContract,
  };
}
